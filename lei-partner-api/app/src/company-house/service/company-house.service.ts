import axios, { Method } from 'axios';
import { COMPANY_HOUSE } from 'src/gleif/constants/gleif.constants';
import { CompanyHouseEndpointEnum } from '../enum/company-house-endpoint.enum';
import { Injectable } from '@nestjs/common';

@Injectable()
export class CompanyHouseService {
  constructor() {}

  async makeRequest(url: string, method: Method, data?: any) {
    const apiKey = process.env.COMPANY_HOUSE_API_KEY;
    const encodedKey =
      apiKey && Buffer.from(apiKey + ':', 'utf-8').toString('base64');
    try {
      const response = await axios({
        method,
        url: `${COMPANY_HOUSE}/${url}`,
        data,
        headers: {
          Authorization: `Basic ${encodedKey}`,
          // Accept: 'application/json',
        },
      });

      const addressTranslate = (gbCompany: any) => {
        const array = gbCompany.address_snippet.split(',');
        
        return [...array.slice(1), array[0]]
          .filter((address) => !address.includes(gbCompany.address.postal_code))
          .join(',');
      };

      return response.data?.items?.map((gbCompany) => ({
        company_id: gbCompany.company_number,
        reg_code: gbCompany.company_number,
        name: gbCompany.title,
        historical_names: [],
        status: gbCompany.company_status === 'active' ? 'R' : 'D',
        legal_address: addressTranslate(gbCompany),
        zip_code: gbCompany.address.postal_code,
        url: `https://find-and-update.company-information.service.gov.uk${gbCompany.links.self}`,
      }));
    } catch (error) {
      return {
        error: error?.message || error?.response?.data,
      };
    }
  }

  async search(q: string) {
    return await this.makeRequest(
      CompanyHouseEndpointEnum.Search + `?q=${q}`,
      'get',
    );
  }
}
