import { Controller, Get, Query } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { StatisticsService } from '../service/statistics.service';

@Controller({
  path: 'v1/statistics',
})
@ApiTags('Statistic Controller')
export class StatisticController {
  constructor(private statisticsService: StatisticsService) {}

  @Get()
  async getRecentGleifs() {
    return await this.statisticsService.getStatistics();
  }
}
