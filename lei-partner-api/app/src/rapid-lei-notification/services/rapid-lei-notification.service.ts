import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { RapidLeiNotification } from '../entities/rapid-lei-notification.entity';

@Injectable()
export class RapidLeiNotificationService {
  constructor(
    @InjectRepository(RapidLeiNotification)
    private readonly notificationRepo: Repository<RapidLeiNotification>,
  ) {}

  async create(data: object, createdAt?: Date): Promise<RapidLeiNotification> {
    const notification = this.notificationRepo.create({
      data: JSON.stringify(data),
      createdAt: createdAt ?? new Date(),
    });
    return this.notificationRepo.save(notification);
  }

  async findAll(): Promise<RapidLeiNotification[]> {
    return this.notificationRepo.find();
  }
}
