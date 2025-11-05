import { Injectable, UnauthorizedException } from '@nestjs/common';
import { RoleEnum } from '../../commons/enums/role.enum';
import { config } from 'dotenv';
import { Strategy } from 'passport-custom';
import { PassportStrategy } from '@nestjs/passport';
import { AccessType } from 'src/commons/enums/access-type.enum';
config();

@Injectable()
export class AdminKeyGuard extends PassportStrategy(Strategy, 'admin-key') {
  constructor() {
    super();
  }
  validate(req): Boolean {
    // if(req.headers['x-api-key'] !== process.env.ADMIN_API_KEY) return false;

    // req.appMode = AccessType.ADMIN;
    return true;
  }
}
