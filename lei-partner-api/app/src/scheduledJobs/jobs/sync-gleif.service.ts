import { Injectable, OnModuleInit } from '@nestjs/common';
import { Cron, CronExpression } from '@nestjs/schedule';
import axios from 'axios';
import { InjectRepository } from '@nestjs/typeorm';
import { Gleif } from '../../gleif/entity/gleif.entity';
import { Repository } from 'typeorm';
import { StatisticsService } from 'src/statistics/service/statistics.service';
import { Statistics } from 'src/statistics/entity/statistics.entity';

@Injectable()
export class SyncGleifService implements OnModuleInit {
  constructor(
    @InjectRepository(Gleif)
    private readonly gleifRepository: Repository<Gleif>,
    @InjectRepository(Statistics)
    private readonly statisticsRepository: Repository<Statistics>,
  ) {}
  async onModuleInit() {
    this.runDailyJob();
  }

  @Cron(CronExpression.EVERY_HOUR)
  async runDailyJob() {
    const pageSize = 100;

    const currentDate = new Date();
    const sevenDaysAgo = new Date();
    sevenDaysAgo.setDate(currentDate.getDate() - 30);
    sevenDaysAgo.setHours(0, 0, 0, 0);

    const formattedDate = sevenDaysAgo.toISOString();

    const fetchAndSaveData = async (pageNumber) => {
      const url = `https://api.gleif.org/api/v1/lei-records?filter[entity.legalAddress.country]=EE&page[number]=${pageNumber}&page[size]=${pageSize}`;
      const allUrl = `https://api.gleif.org/api/v1/lei-records?page[number]=1&page[size]=${pageSize}`;
      const last30DaysUrl = `https://api.gleif.org/api/v1/lei-records/?filter[registration.initialRegistrationDate]=>=${formattedDate}&&filter[entity.legalAddress.country]=EE`;

      try {
        let allResponse, last30DaysResponse;
        const response = await axios.get(url);
        const gleifs = response.data.data;

        if (pageNumber === 1) {
          Promise.all([
            (allResponse = await axios.get(allUrl)),
            (last30DaysResponse = await axios.get(last30DaysUrl)),
          ]);

          const existingStatistics = await this.statisticsRepository.find();
          const statistic = existingStatistics?.[0];

          if (statistic) {
            // Update existing record
            await this.statisticsRepository.update(statistic.id, {
              total: allResponse.data.meta.pagination.total,
              last30Days: last30DaysResponse.data.meta.pagination.total,
              lastLeiName:
                last30DaysResponse.data.data[0].attributes.entity.legalName
                  .name,
              lastLeiCode: last30DaysResponse.data.data[0].attributes.lei,
            });
          } else {
            // Create a new record if none exists
            await this.statisticsRepository.save(
              this.statisticsRepository.create({
                total: allResponse.data.meta.pagination.total,
                last30Days: last30DaysResponse.data.meta.pagination.total,
                lastLeiName:
                  last30DaysResponse.data.data[0].attributes.entity.legalName
                    .name,
                lastLeiCode: last30DaysResponse.data.data[0].attributes.lei,
              }),
            );
          }
        }

        for (const gleif of gleifs) {
          const oldGleif = await this.gleifRepository.findOne({
            where: { lei: gleif.attributes.lei },
          });
          if (!oldGleif) {
            const newGleif = new Gleif();
            newGleif.lei = gleif.attributes.lei;
            newGleif.name = gleif.attributes.entity.legalName.name;
            newGleif.country = 'EE';
            newGleif.address = gleif.attributes.entity.legalAddress;
            newGleif.registration = gleif.attributes.registration;
            newGleif.status = gleif.attributes.entity.status;

            await this.gleifRepository.save(newGleif);
          } else {
            // Check if any fields need to be updated
            const addressChanged =
              JSON.stringify(oldGleif.address) !==
              JSON.stringify(gleif.attributes.entity.legalAddress);
            const registrationChanged =
              JSON.stringify(oldGleif.registration) !==
              JSON.stringify(gleif.attributes.registration);
            const statusChanged =
              oldGleif.status !== gleif.attributes.entity.status;

            if (addressChanged || registrationChanged || statusChanged) {
              // Update the existing Gleif entry with new data
              oldGleif.address = gleif.attributes.entity.legalAddress;
              oldGleif.registration = gleif.attributes.registration;
              oldGleif.status = gleif.attributes.entity.status;

              await this.gleifRepository.save(oldGleif);
            }
          }
        }

        if (response.data.links.next) {
          await fetchAndSaveData(pageNumber + 1);
        }
      } catch (error) {
        console.error(
          `Error fetching data for page ${pageNumber}: ${error.message}`,
        );
      }
    };

    await fetchAndSaveData(1);
  }
}
