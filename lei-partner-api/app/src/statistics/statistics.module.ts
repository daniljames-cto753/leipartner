import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Statistics } from './entity/statistics.entity';
import { StatisticsService } from './service/statistics.service';
import { StatisticController } from './controller/statistics.controller';

// imports: [TypeOrmModule.forFeature([Gleif])],
//   controllers: [GleifController],
//   providers: [GleifService, CompanyHouseService],
//   exports: [GleifService],

@Module({
  imports: [TypeOrmModule.forFeature([Statistics])],
  controllers: [StatisticController],
  providers: [StatisticsService],
  exports: [StatisticsService],
})
export class StatisticsModule {}
