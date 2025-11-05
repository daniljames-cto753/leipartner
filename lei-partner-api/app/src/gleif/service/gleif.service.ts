import { Injectable, Logger } from '@nestjs/common';
import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';
import * as https from 'https';
import * as dns from 'dns';
import {
  ARIREGISTER,
  GLEIF_AUTOCOMPLETE,
  GLEIF_URL,
} from '../constants/gleif.constants';
import { LeiRecordDto } from '../dto/gleif-response.dto';
import { PaginationDto } from '../../commons/dto/pagination.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Gleif } from '../entity/gleif.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class GleifService {
  private readonly logger = new Logger(GleifService.name);
  private readonly axiosInstance: AxiosInstance;

  constructor(
    @InjectRepository(Gleif)
    private readonly gleifRepository: Repository<Gleif>,
  ) {
    // Configure axios with proper timeouts and retry logic
    this.axiosInstance = axios.create({
      timeout: 30000, // 30 seconds timeout
      headers: {
        'User-Agent': 'LEI-Partner-API/1.0',
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
    });

    // Add request interceptor for logging
    this.axiosInstance.interceptors.request.use(
      (config) => {
        this.logger.debug(`Making request to: ${config.url}`);
        return config;
      },
      (error) => {
        this.logger.error('Request interceptor error:', error);
        return Promise.reject(error);
      }
    );

    // Add response interceptor for error handling
    this.axiosInstance.interceptors.response.use(
      (response) => {
        this.logger.debug(`Response received from: ${response.config.url} - Status: ${response.status}`);
        return response;
      },
      (error) => {
        this.logger.error(`Request failed to: ${error.config?.url}`, {
          message: error.message,
          code: error.code,
          status: error.response?.status,
          statusText: error.response?.statusText,
        });
        return Promise.reject(error);
      }
    );
  }

  private async makeRequestWithRetry<T>(
    url: string,
    config: AxiosRequestConfig = {},
    maxRetries: number = 3,
    retryDelay: number = 1000
  ): Promise<T> {
    let lastError: Error;

    for (let attempt = 1; attempt <= maxRetries; attempt++) {
      try {
        // this.logger.debug(`Attempt ${attempt}/${maxRetries} for URL: ${url}`);
        // const response = await this.axiosInstance.get(url, config);
        // return response.data;

        const ipv4AxiosInstance = this.createIPv4AxiosInstance();
        const response = await ipv4AxiosInstance.get(url);

        return response.data;
      } catch (error) {
        lastError = error;
        this.logger.warn(`Attempt ${attempt}/${maxRetries} failed for URL: ${url}`, {
          error: error.message,
          code: error.code,
          status: error.response?.status,
          isNetworkError: error.code === 'ENOTFOUND' || error.code === 'ECONNREFUSED' || error.code === 'ETIMEDOUT',
        });

        // Don't retry on client errors (4xx) or if it's the last attempt
        if (error.response?.status >= 400 && error.response?.status < 500) {
          throw error;
        }

        if (attempt === maxRetries) {
          break;
        }

        // Exponential backoff with jitter
        const delay = retryDelay * Math.pow(2, attempt - 1) + Math.random() * 1000;
        this.logger.debug(`Waiting ${delay}ms before retry ${attempt + 1}`);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }

    // Enhance error message for better debugging
    if (lastError) {
      const enhancedError = new Error(
        `Failed to connect to GLEIF API after ${maxRetries} attempts. ` +
        `Last error: ${lastError.message}. ` +
        `URL: ${url}. ` +
        `Error code: ${(lastError as any).code || 'UNKNOWN'}`
      );
      enhancedError.stack = lastError.stack;
      throw enhancedError;
    }

    throw lastError;
  }

  async getRecentGleifs(pagination: PaginationDto) {
    const url = `${GLEIF_URL}?filter[entity.legalAddress.country]=EE&page[number]=${
      pagination.page ?? 1
    }&page[size]=${pagination.limit ?? 10}`;
    
    try {
      const response = await this.makeRequestWithRetry<{data: any[]}>(url);
      const data: LeiRecordDto[] = response.data.map((record) => {
        return {
          lei: record.attributes.lei,
          legalName: record.attributes.entity.legalName.name,
          addressLines: record.attributes.entity.legalAddress.addressLines[0],
          country: record.attributes.entity.legalAddress.country,
          registration: record.attributes.registration,
        };
      });

      return data;
    } catch (error) {
      this.logger.error('Failed to get recent GLEIFs:', error);
      throw error;
    }
  }
  async searchGleif(q: string, locale: string) {
    const urlLegalName = `${GLEIF_URL}?filter[entity.legalAddress.country]=${locale.toUpperCase()}&filter%5Bentity.legalName%5D=${q}`;
    const urlCompanyId = `${GLEIF_URL}?filter[entity.legalAddress.country]=${locale.toUpperCase()}&filter%5Bentity.registeredAs%5D=${q}`;
    const urlLei = `${GLEIF_URL}?filter[entity.legalAddress.country]=${locale.toUpperCase()}&filter%5Blei%5D=${q}`;

    try {
      // Get local results first
      const localGleif = await this.gleifRepository.find({
        where: {
          name: ILike(`%${q}%`),
        },
        take: 5,
      });

      // Make concurrent requests with retry logic
      const [resLegalName, resCompanyId, resLei] = await Promise.allSettled([
        this.makeRequestWithRetry(urlLegalName),
        this.makeRequestWithRetry(urlCompanyId),
        this.makeRequestWithRetry(urlLei),
      ]);

      // Process successful responses
      const onlineResults = [];
      
      if (resLegalName.status === 'fulfilled') {
        onlineResults.push(...(resLegalName.value as any).data || []);
      } else {
        this.logger.warn('Legal name search failed:', resLegalName.reason);
      }
      
      if (resCompanyId.status === 'fulfilled') {
        onlineResults.push(...(resCompanyId.value as any).data || []);
      } else {
        this.logger.warn('Company ID search failed:', resCompanyId.reason);
      }
      
      if (resLei.status === 'fulfilled') {
        onlineResults.push(...(resLei.value as any).data || []);
      } else {
        this.logger.warn('LEI search failed:', resLei.reason);
      }

      const data = onlineResults.map((record) => {
        return {
          name: record.attributes.entity.legalName.name,
          lei: record.attributes.lei,
          registration: {
            initialRegistrationDate:
              record.attributes.registration.initialRegistrationDate,
            status: record.attributes.registration.status,
            nextRenewalDate: record.attributes.registration.nextRenewalDate,
          },
        };
      });

      const combinedResults = [];

      // Add online results to combinedResults
      data.forEach((onlineRecord) => {
        combinedResults.push(onlineRecord);
      });

      // Check and add local results to combinedResults if LEI does not exist in online results
      localGleif.forEach((localRecord) => {
        const existsInOnline = combinedResults.some(
          (result) => result.lei === localRecord.lei,
        );
        if (!existsInOnline) {
          combinedResults.push({
            name: localRecord.name,
            lei: localRecord.lei,
            registration: localRecord.registration,
          });
        }
      });

      // Limit the total results to 5
      const finalResults = combinedResults.slice(0, 5);

      return finalResults;
    } catch (error) {
      this.logger.error('Failed to search GLEIF:', error);
      throw error;
    }
  }

  async searchGleifV2(q) {
    try {
      // const url = `${ARIREGISTER}?q=${q}`;
      const url = `${GLEIF_AUTOCOMPLETE}&q=${q}&filter[registration.managingLou]=!529900T8BM49AURSDO55&filter[entity.addresses.country]=GB&filter[registration.status]=ISSUED`;

      console.log("GleifV2 URL:", url);

      const response = await this.makeRequestWithRetry<{data: any}>(url);
      return response.data;
    } catch (error) {
      this.logger.error('Failed to search GLEIF V2:', error);
      throw error;
    }
  }

  async getGleifsById(id: string) {
    try {
      const url = `${GLEIF_URL}/${id}`;
      const response = await this.makeRequestWithRetry(url);
      return response;
    } catch (error) {
      this.logger.error('Failed to get GLEIF by ID:', error);
      throw error;
    }
  }

  async getGleifByLei(lei: string) {
    try {
      const url = `${GLEIF_URL}/${lei}`;
      const response = await this.makeRequestWithRetry(url);
      return response;
    } catch (error) {
      this.logger.error('Failed to get GLEIF by LEI:', error);
      throw error;
    }
  }

  async getAutoComplete(q) {
    try {
      const url = `${GLEIF_AUTOCOMPLETE}&q=${q}`;
      const response = await this.makeRequestWithRetry(url);
      return response;
    } catch (error) {
      this.logger.error('Failed to get autocomplete:', error);
      throw error;
    }
  }

  async testGleifConnectivity(): Promise<{status: string, message: string, details?: any}> {
    try {
      // Test with a simple request to the GLEIF API
      const testUrl = `${GLEIF_URL}?page[size]=1`;
      const response = await this.makeRequestWithRetry(testUrl, {}, 1, 5000); // Single attempt with 5s timeout
      
      return {
        status: 'connected',
        message: 'GLEIF API is accessible',
        details: {
          responseTime: 'successful',
          dataReceived: !!response,
        }
      };
    } catch (error) {
      this.logger.error('GLEIF connectivity test failed:', error);
      return {
        status: 'disconnected',
        message: 'GLEIF API is not accessible',
        details: {
          error: error.message,
          code: error.code,
          url: GLEIF_URL,
        }
      };
    }
  }

  // Create HTTP agent that forces IPv4
  private createIPv4Agent() {
    return new https.Agent({
      family: 4, // Force IPv4
      keepAlive: true,
      timeout: 30000,
      // Additional IPv4-specific options
      maxSockets: 50,
      maxFreeSockets: 10,
      scheduling: 'fifo',
    });
  }

  // Create axios instance with IPv4 forcing
  private createIPv4AxiosInstance() {
    return axios.create({
      timeout: 30000,
      headers: {
        'User-Agent': 'LEI-Partner-API/1.0',
        'Accept': 'application/json',
        'Content-Type': 'application/json',
      },
      httpsAgent: this.createIPv4Agent(),
    });
  }

  // Test IPv4 connectivity to a host
  async testIPv4Connectivity(hostname: string = 'api.gleif.org'): Promise<{ipv4: string | null, ipv6: string | null, error?: string}> {
    return new Promise((resolve) => {
      const results = { ipv4: null, ipv6: null, error: null };
      
      // Test IPv4
      dns.lookup(hostname, { family: 4 }, (err, address, family) => {
        if (err) {
          results.error = `IPv4 lookup failed: ${err.message}`;
        } else {
          results.ipv4 = address;
          this.logger.debug(`IPv4 resolution for ${hostname}: ${address}`);
        }
        
        // Test IPv6
        dns.lookup(hostname, { family: 6 }, (err, address, family) => {
          if (!err) {
            results.ipv6 = address;
            this.logger.debug(`IPv6 resolution for ${hostname}: ${address}`);
          }
          
          resolve(results);
        });
      });
    });
  }

  // Direct API call without caching or fallback, with IPv4 forcing
  async getDirectLeiRecord(lei: string) {
    try {
      const url = `${GLEIF_URL}/${lei}`;
      this.logger.debug(`Making direct API call to: ${url} (forcing IPv4)`);
      
      // Test IPv4 connectivity first (optional, for debugging)
      if (process.env.NODE_ENV === 'development') {
        const connectivity = await this.testIPv4Connectivity('api.gleif.org');
        this.logger.debug(`IPv4 connectivity test: ${JSON.stringify(connectivity)}`);
      }
      
      // Use the IPv4-forced axios instance
      const ipv4AxiosInstance = this.createIPv4AxiosInstance();
      const response = await ipv4AxiosInstance.get(url);
      
      this.logger.debug(`Direct API call successful for LEI: ${lei} (IPv4) - Status: ${response.status}`);
      
      return response.data;
    } catch (error) {
      this.logger.error(`Direct API call failed for LEI: ${lei}`, {
        error: error.message,
        code: error.code,
        status: error.response?.status,
        family: error.family || 'unknown',
        address: error.address || 'unknown',
      });
      throw error;
    }
  }
}