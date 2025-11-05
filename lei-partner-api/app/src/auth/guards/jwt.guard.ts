import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Request } from 'express';
import { Strategy } from 'passport-custom';
import { CustomRedisService } from '../../redis/custom-redis.service';
import { UserService } from '../../user/service/user.service';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';
import jwtConstants from '../constants/jwt.constant';

@Injectable()
export class JwtGuard extends PassportStrategy(Strategy, 'jwt') {
  constructor(
    private readonly userService: UserService,
    private readonly redisService: CustomRedisService,
    private readonly jwtService: JwtService,
  ) {
    super();
  }

  async validate(req: Request) {
    const authorizationHeader = req.headers['authorization'];

    if (!authorizationHeader) throw new UnauthorizedException('invalid token.');

    if (authorizationHeader.search('Bearer ') !== 0)
      throw new UnauthorizedException('invalid token.');

    const accessToken = authorizationHeader.replace('Bearer ', '');

    if (!accessToken) {
      throw new UnauthorizedException('No access token.');
    }

    if (await this.redisService.isTokenInBlacklisted(accessToken)) {
      throw new UnauthorizedException('Token is blacklisted.');
    }

    let payload: JwtPayloadDto;

    try {
      payload = await this.jwtService.verifyAsync(accessToken, {
        secret: jwtConstants.accessSecret,
      });
    } catch (e) {
      throw new UnauthorizedException('Invalid JWT.');
    }

    const user = await this.userService.findById(payload.id);
    if (!user) {
      throw new UnauthorizedException("User doesn't exist");
    }

    return user;
  }
}
