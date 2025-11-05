import { Module } from '@nestjs/common';
import { CustomRedisModule } from '../redis/custom-redis.module';
import { RapidLeiConfigService } from './config/rapid-lei-config.service';
import { RapidLeiController } from './controller/rapid-lei.controller';
import { RapidLeiService } from './service/rapid-lei.service';
import { PaymentConfigService } from 'src/payment/config/payment-config.service';
import { GleifModule } from 'src/gleif/gleif.module';
import { ReferralModule } from '../referral/referral.module';

@Module({
  imports: [CustomRedisModule, GleifModule, ReferralModule],
  controllers: [RapidLeiController],
  providers: [
    RapidLeiConfigService,
    PaymentConfigService,
    RapidLeiService,
  ],
  exports: [RapidLeiService],
})
export class RapidLeiModule {}
