import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { RapidLeiService } from '../service/rapid-lei.service';
import { PreSubmissionDto } from '../dto/pre-submission.dto';
import { GleifService } from 'src/gleif/service/gleif.service';

@Controller('rapidlei')
@ApiTags('Rapid Lei Controllers')
export class RapidLeiController {
  constructor(
    private rapidLeiService: RapidLeiService,
    private gleifService: GleifService,
  ) {}

  @Get('account/info')
  async getUserInformation() {
    return await this.rapidLeiService.getUserInformation();
  }

  @Get('jurisdictions')
  async getJurisdictions() {
    return await this.rapidLeiService.getJurisdictions();
  }

  @Post('pre-submission')
  async preSubmission(@Body() data: PreSubmissionDto) {
    // if (data.legalJurisdiction === 'EE') {
    //   const gleifResponse = await this.gleifService.getAutoComplete(
    //     data.keyword,
    //   );

    //   return {
    //     searchResults: gleifResponse.data
    //       .filter((response) => !!response?.relationships)
    //       .map((response) => this.mapGleifResponse(response)),
    //   };
    // }
    return await this.rapidLeiService.preSubmission(data);
  }

  @Get('is-renewable/:lei')
  async getRenewable(@Param('lei') lei: string) {
    const leis = await this.rapidLeiService.getRenewableLeis(lei);

    return leis;

    // const company = await this.gleifService.getGleifByLei(lei);

    // if (
    //   !!company &&
    //   !!leis.find(
    //     (element) =>
    //       element.companyName === company.data.attributes.entity.legalName.name,
    //   )
    // ) {
    //   return company.data.attributes.entity.legalName.name;
    // } else {
    //   return '';
    // }
  }

  private mapGleifResponse(response: any) {
    return {
      companyId: response.company_id || '',
      companyName: response.attributes.value || '',
      companyNumber: response.reg_code || '',
      leiNumber: response.relationships['lei-records'].data.id || '',
      legalJurisdiction: 'EE',
    };
  }
}
