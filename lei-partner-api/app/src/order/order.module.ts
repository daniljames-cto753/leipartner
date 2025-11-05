import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ItemModule } from '../item/item.module';
import { Order } from './entity/order.entity';
import { OrderService } from './service/order.service';
import { RenewalService } from './service/renew.service';
import { MailService } from 'src/mail/mail.service';
import { OrderController } from './controller/order.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), ItemModule],
  controllers: [OrderController],
  providers: [OrderService, RenewalService, MailService],
  exports: [OrderService],
})
export class OrderModule {}
