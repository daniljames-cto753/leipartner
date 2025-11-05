import { Module } from '@nestjs/common';
import { GleifController } from './controller/gleif.controller';
import { GleifService } from './service/gleif.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gleif } from './entity/gleif.entity';
import { CompanyHouseService } from 'src/company-house/service/company-house.service';

@Module({
  imports: [TypeOrmModule.forFeature([Gleif])],
  controllers: [GleifController],
  providers: [GleifService, CompanyHouseService],
  exports: [GleifService],
})
export class GleifModule {}
