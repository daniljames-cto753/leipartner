import { BadRequestException, Injectable } from '@nestjs/common';
import { config } from 'dotenv';
import * as process from 'process';
import axios from 'axios';
import { CustomRedisService } from '../../redis/custom-redis.service';

config();
@Injectable()
export class RapidLeiConfigService {
  constructor(private customRedisService: CustomRedisService) {}
  get grantType(): string {
    if (process.env.GRANT_TYPE == '') {
      throw new BadRequestException('Grant Type Not Found');
    }
    return process.env.GRANT_TYPE;
  }
  get clientId(): string {
    if (process.env.CLIENT_ID == '') {
      throw new BadRequestException('ClientID Not Found');
    }
    return process.env.CLIENT_ID;
  }
  get clientSecret(): string {
    if (process.env.CLIENT_SECRET == '') {
      throw new BadRequestException('CLIENT SECRET Not Found');
    }
    return process.env.CLIENT_SECRET;
  }

  get rapidLeiUrl(): string {
    if (process.env.RAPID_LEI_URL == '') {
      throw new BadRequestException('Rapid Lei Url Not Found');
    }
    return process.env.RAPID_LEI_URL;
  }

  async authToken() {
    const token = await this.authTokenFromRedis();
    if (!token) {
      let newToken: any = {};
      const config = {
        method: 'post',
        maxBodyLength: Infinity,
        url: `${this.rapidLeiUrl}/auth/token`,
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
          Accept: 'application/json',
        },
        data: {
          grant_type: this.grantType,
          client_id: this.clientId,
          client_secret: this.clientSecret,
        },
      };
      await axios(config).then((response) => (newToken = response.data));

      await this.customRedisService.set(
        'rapidLeiToken',
        newToken.access_token,
        newToken.expires_in,
      );
      return `Bearer ${newToken.access_token}`;
    }
    
    return `Bearer ${token}`;
  }

  async authTokenFromRedis() {
  return (await this.customRedisService.get('rapidLeiToken')) || '';
  }
}
