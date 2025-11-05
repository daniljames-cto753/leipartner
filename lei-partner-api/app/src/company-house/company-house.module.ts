import { Module } from '@nestjs/common';
import { CompanyHouseService } from './service/company-house.service';

@Module({
  providers: [CompanyHouseService],
  exports: [CompanyHouseService],
})
export class CompanyHouseModule {}
