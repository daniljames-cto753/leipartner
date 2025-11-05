import { Injectable, UnauthorizedException } from '@nestjs/common';
import { config } from 'dotenv';
import { Strategy } from 'passport-custom';
import { PassportStrategy } from '@nestjs/passport';
import { RoleEnum } from 'src/commons/enums/role.enum';
config();

@Injectable()
export class AdminGuard extends PassportStrategy(Strategy, 'admin') {
  constructor() {
    super();
  }
  validate(req): Boolean {
    // const apiKey = req.headers['x-api-key'];
    const userRoles = req.user?.roles;
    if (!userRoles || userRoles.length === 0) {
      return false;
    }

    const isAdmin = userRoles.some((role) => role.name === RoleEnum.ADMIN);

    // if (!(apiKey === process.env.ADMIN_API_KEY && isAdmin)) {
    //   return false;
    // }
    return req.user;
  }
}
