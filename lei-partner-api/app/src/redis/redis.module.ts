import { Module } from '@nestjs/common';
import { config } from 'dotenv';
import { RedisModule as CoreRedisModule} from '@liaoliaots/nestjs-redis';
config();

@Module({
  imports: [
    CoreRedisModule.forRoot({
        config: process.env.REDIS_URL 
          ? { url: process.env.REDIS_URL }
          : {
              host: process.env.REDIS_HOST || 'localhost',
              port: parseInt(process.env.REDIS_PORT, 10) || 6379,
              username: process.env.REDIS_USERNAME || 'your_username',
              password: process.env.REDIS_PASSWORD || 'your_password'
            }
      })
  ],
})
export class RedisModule {}
