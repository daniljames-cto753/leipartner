import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Statistics } from '../entity/statistics.entity';
import { Repository } from 'typeorm';

@Injectable()
export class StatisticsService {
  constructor(
    @InjectRepository(Statistics)
    private readonly statisticsRepository: Repository<Statistics>,
  ) {}

  async getStatistics() {
    return await this.statisticsRepository.find();
  }

  async createStatistics(total: number, last30Days: number) {
    const statistics = this.statisticsRepository.create({
      total,
      last30Days,
    });

    return await this.statisticsRepository.save(statistics);
  }
}
