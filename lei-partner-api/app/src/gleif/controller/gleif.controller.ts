import { Controller, Get, Param, Query, BadRequestException } from '@nestjs/common';
import { GleifService } from '../service/gleif.service';
import { ApiOperation, ApiQuery, ApiTags, ApiParam } from '@nestjs/swagger';
import { PaginationDto } from '../../commons/dto/pagination.dto';
import { CompanyHouseService } from 'src/company-house/service/company-house.service';

@Controller({
  path: 'v1/gleif',
})
@ApiTags('Gleif Controller')
export class GleifController {
  constructor(
    private gleifService: GleifService,
    private companyHouseService: CompanyHouseService,
  ) {}

  localeSearch = {
    ee: this.gleifService.searchGleifV2.bind(this.gleifService),
    gb: this.companyHouseService.search.bind(this.companyHouseService),
  };

  @Get()
  @ApiQuery({ name: 'page', required: false, type: Number })
  @ApiQuery({ name: 'limit', required: false, type: Number })
  @ApiOperation({
    description:
      'Returns all the recent lei registration (ONLY ESTONIA AND GB)',
  })
  async getRecentGleifs(@Query() paginationDto: PaginationDto) {
    return await this.gleifService.getRecentGleifs(paginationDto);
  }

  @Get('/search/:locale')
  @ApiQuery({ name: 'q', required: true, type: String })
  @ApiOperation({
    description: 'Search all the  lei registration (ONLY ESTONIA AND GB)',
  })
  async searchGleifs(@Query('q') q: string, @Param('locale') locale: string) {
    return await this.gleifService.searchGleif(q, locale);
  }

  @Get('/v2/:locale/search')
  @ApiQuery({ name: 'q', required: true, type: String })
  @ApiOperation({
    description: 'Search all the lei registration',
  })
  async searchGleifsV2(@Query('q') q: string, @Param('locale') locale: string) {
    return await this.gleifService.searchGleifV2(q);
  }

  @Get('public/:lei')
  @ApiParam({ 
    name: 'lei', 
    description: 'LEI (Legal Entity Identifier) - 20 character alphanumeric code', 
    example: '98450073703F59B5E047' 
  })
  @ApiOperation({
    description: 'Get LEI record by ID from GLEIF API (Public endpoint - no authentication required)',
  })
  async getPublicLeiRecord(@Param('lei') lei: string) {
    // Basic validation before calling service
    if (!lei || typeof lei !== 'string') {
      throw new BadRequestException('LEI ID is required and must be a string');
    }
    
    if (lei.length !== 20) {
      throw new BadRequestException('LEI must be exactly 20 characters long');
    }
    
    if (!/^[A-Z0-9]{20}$/.test(lei)) {
      throw new BadRequestException('LEI must contain only uppercase letters and numbers');
    }

    try {
      return await this.gleifService.getGleifsById(lei);
    } catch (error) {
      // Enhanced error handling for better user experience
      if (error.message.includes('ETIMEDOUT') || error.message.includes('ECONNREFUSED')) {
        throw new BadRequestException({
          message: 'GLEIF API is currently unavailable. Please try again later.',
          error: 'SERVICE_UNAVAILABLE',
          details: {
            lei: lei,
            timestamp: new Date().toISOString(),
            suggestion: 'The GLEIF API is experiencing connectivity issues. This might be temporary.'
          }
        });
      }
      
      if (error.message.includes('Failed to connect to GLEIF API after')) {
        throw new BadRequestException({
          message: 'Unable to retrieve LEI data at this time. Please try again later.',
          error: 'API_TIMEOUT',
          details: {
            lei: lei,
            timestamp: new Date().toISOString(),
            suggestion: 'The request timed out after multiple attempts. This could be due to high API load.'
          }
        });
      }
      
      // Re-throw other errors
      throw error;
    }
  }

  @Get('direct/:lei')
  @ApiParam({ 
    name: 'lei', 
    description: 'LEI (Legal Entity Identifier) - 20 character alphanumeric code', 
    example: '98450073703F59B5E047' 
  })
  @ApiOperation({
    description: 'Get LEI record directly from GLEIF API (No caching, always fresh data)',
  })
  async getDirectLeiRecord(@Param('lei') lei: string) {
    // Basic validation before calling service
    if (!lei || typeof lei !== 'string') {
      throw new BadRequestException('LEI ID is required and must be a string');
    }
    
    if (lei.length !== 20) {
      throw new BadRequestException('LEI must be exactly 20 characters long');
    }
    
    if (!/^[A-Z0-9]{20}$/.test(lei)) {
      throw new BadRequestException('LEI must contain only uppercase letters and numbers');
    }

    try {
      return await this.gleifService.getDirectLeiRecord(lei);
    } catch (error) {
      // Enhanced error handling for better user experience
      if (error.message.includes('ETIMEDOUT') || error.message.includes('ECONNREFUSED')) {
        throw new BadRequestException({
          message: 'GLEIF API is currently unavailable. Please try again later.',
          error: 'SERVICE_UNAVAILABLE',
          details: {
            lei: lei,
            timestamp: new Date().toISOString(),
            suggestion: 'The GLEIF API is experiencing connectivity issues. This might be temporary.'
          }
        });
      }
      
      if (error.message.includes('Failed to connect to GLEIF API after')) {
        throw new BadRequestException({
          message: 'Unable to retrieve LEI data at this time. Please try again later.',
          error: 'API_TIMEOUT',
          details: {
            lei: lei,
            timestamp: new Date().toISOString(),
            suggestion: 'The request timed out after multiple attempts. This could be due to high API load.'
          }
        });
      }
      
      // Re-throw other errors
      throw error;
    }
  }

  @Get('ipv4-test')
  @ApiOperation({
    description: 'Test IPv4 connectivity to GLEIF API',
  })
  async testIPv4Connectivity() {
    try {
      const connectivity = await this.gleifService.testIPv4Connectivity('api.gleif.org');
      
      return {
        status: connectivity.ipv4 ? 'success' : 'failed',
        timestamp: new Date().toISOString(),
        hostname: 'api.gleif.org',
        ipv4: connectivity.ipv4,
        ipv6: connectivity.ipv6,
        error: connectivity.error,
        message: connectivity.ipv4 ? 'IPv4 connectivity available' : 'IPv4 connectivity failed',
        details: {
          dnsResolution: {
            ipv4: connectivity.ipv4,
            ipv6: connectivity.ipv6,
          },
          globalDnsOrder: 'ipv4first',
          nodeVersion: process.version,
        }
      };
    } catch (error) {
      return {
        status: 'error',
        timestamp: new Date().toISOString(),
        hostname: 'api.gleif.org',
        error: error.message,
        message: 'IPv4 connectivity test failed',
      };
    }
  }

  @Get('health')
  @ApiOperation({
    description: 'Health check endpoint for GLEIF service connectivity',
  })
  async healthCheck() {
    try {
      // Test GLEIF API connectivity
      const connectivityTest = await this.gleifService.testGleifConnectivity();
      
      return {
        status: connectivityTest.status === 'connected' ? 'healthy' : 'unhealthy',
        timestamp: new Date().toISOString(),
        environment: process.env.APP_MODE || 'Unknown',
        nodeVersion: process.version,
        gleifApiStatus: connectivityTest.status,
        message: connectivityTest.message,
        details: connectivityTest.details
      };
    } catch (error) {
      return {
        status: 'unhealthy',
        timestamp: new Date().toISOString(),
        environment: process.env.APP_MODE || 'Unknown',
        nodeVersion: process.version,
        gleifApiStatus: 'error',
        error: error.message,
        details: {
          code: error.code,
          status: error.response?.status,
          statusText: error.response?.statusText
        }
      };
    }
  }

  @Get(':id')
  @ApiParam({ name: 'id', description: 'LEI (Legal Entity Identifier) - 20 character alphanumeric code', example: '984500AS1FE3E398HF62' })
  @ApiOperation({
    description: 'Get LEI record by ID from GLEIF API',
  })
  async getGleifsById(@Param('id') id: string) {
    // Basic validation before calling service
    if (!id || typeof id !== 'string') {
      throw new BadRequestException('LEI ID is required and must be a string');
    }
    
    if (id.length !== 20) {
      throw new BadRequestException('LEI must be exactly 20 characters long');
    }
    
    if (!/^[A-Z0-9]{20}$/.test(id)) {
      throw new BadRequestException('LEI must contain only uppercase letters and numbers');
    }

    return await this.gleifService.getGleifsById(id);
  }
}
