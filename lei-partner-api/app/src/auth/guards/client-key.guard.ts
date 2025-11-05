import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';
import { config } from 'dotenv';
import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-custom';
config();

@Injectable()
export class ClientKeyGuard extends PassportStrategy(Strategy, 'client-key') {
  validate(req) {
    // return req.headers['x-api-key'] === process.env.CLIENT_API_KEY;
    return true;
  }
}
