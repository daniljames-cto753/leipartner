import { Injectable } from '@nestjs/common';
import { InjectRedis } from '@liaoliaots/nestjs-redis';
import Redis from 'ioredis';
import expirationConstants from '../auth/constants/token-expiration.constant';

@Injectable()
export class CustomRedisService {
  constructor(@InjectRedis() private readonly redis: Redis) {}

  async blacklistToken(
    token: string,
    time: number = expirationConstants.refreshExpirationInSecs,
  ) {
    await this.redis.set(`bl_${token}`, 1, 'EX', time);
  }

  async isTokenInBlacklisted(token: string) {
    return await this.redis.exists(`bl_${token}`);
  }

  async set(key: string, value: string, time: number) {
    await this.redis.set(key, value, 'EX', time);
  }

  async get(key: string) {
    return await this.redis.get(key);
  }
}
