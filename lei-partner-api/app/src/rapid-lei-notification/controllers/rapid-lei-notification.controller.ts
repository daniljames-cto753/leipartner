import { Controller, Get } from '@nestjs/common';
import { RapidLeiNotificationService } from '../services/rapid-lei-notification.service';

@Controller('v1/rapid-lei-notifications')
export class RapidLeiNotificationController {
  constructor(
    private readonly notificationService: RapidLeiNotificationService,
  ) {}

  @Get()
  async findAll() {
    return this.notificationService.findAll();
  }
}
