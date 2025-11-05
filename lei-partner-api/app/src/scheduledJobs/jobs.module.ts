import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { SyncGleifService } from './jobs/sync-gleif.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Gleif } from '../gleif/entity/gleif.entity';
import { StatisticsService } from 'src/statistics/service/statistics.service';
import { Statistics } from 'src/statistics/entity/statistics.entity';

@Module({
  imports: [ScheduleModule.forRoot(), TypeOrmModule.forFeature([Gleif, Statistics])],
  providers: [SyncGleifService, StatisticsService],
})
export class JobsModule {}
