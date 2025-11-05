import { Module } from '@nestjs/common';
import { RedisModule } from '@liaoliaots/nestjs-redis';
import { CustomRedisService } from './custom-redis.service';

@Module({
  imports: [RedisModule],
  providers: [CustomRedisService],
  exports: [CustomRedisService],
})
export class CustomRedisModule {}
