import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReferralController } from './controller/referral.controller';
import { ReferralService } from './service/referral.service';
import { Referral } from './entity/referral.entity';
import { ReferralUsage } from './entity/referral-usage.entity';
import { Order } from '../order/entity/order.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Referral, ReferralUsage, Order])],
  controllers: [ReferralController],
  providers: [ReferralService],
  exports: [ReferralService],
})
export class ReferralModule {} 