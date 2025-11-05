import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RapidLeiNotification } from './entities/rapid-lei-notification.entity';
import { RapidLeiNotificationService } from './services/rapid-lei-notification.service';
import { RapidLeiNotificationController } from './controllers/rapid-lei-notification.controller';

@Module({
  imports: [TypeOrmModule.forFeature([RapidLeiNotification])],
  providers: [RapidLeiNotificationService],
  controllers: [RapidLeiNotificationController],
  exports: [RapidLeiNotificationService],
})
export class RapidLeiNotificationModule {}
