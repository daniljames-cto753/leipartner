import {
  BadRequestException,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { AccessType } from 'src/commons/enums/access-type.enum';
import { v4 as uuidv4 } from 'uuid';
import { MailService } from '../../mail/mail.service';
import { CustomRedisService } from '../../redis/custom-redis.service';
import {
  ResetPasswordDto,
  TokenQueryDto,
  UserEmailDto,
} from '../../user/dto/reset-password.dto';
import { User } from '../../user/entity/user.entity';
import { UserService } from '../../user/service/user.service';
import jwtConstants from '../constants/jwt.constant';
import expirationConstants from '../constants/token-expiration.constant';
import { JwtPayloadDto } from '../dto/jwt-payload.dto';
import { JwtTokensDto } from '../dto/jwt-tokens.dto';
import { LoginDto } from '../dto/login.dto';
import { OtpDto } from '../dto/otp.dto';
import { Otp } from '../entity/otp.entity';
import { isAdmin } from '../utils/isAdmin.util';
import { RegisterDto } from './../dto/register.dto';
import { OtpService } from './otp.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
    private readonly redisService: CustomRedisService,
    private readonly mailService: MailService,
    private readonly otpService: OtpService,
  ) {}

  private jwtSignTokens(jwtPayload: JwtPayloadDto): any {
    return {
      accessToken: this.jwtService.sign(jwtPayload, {
        expiresIn: expirationConstants.accessExpiration,
        secret: jwtConstants.accessSecret,
      }),
      refreshToken: this.jwtService.sign(jwtPayload, {
        expiresIn: expirationConstants.refreshExpiration,
        secret: jwtConstants.refreshSecret,
      }),
    };
  }

  async register(registerDto: RegisterDto) {
    const user = await this.userService.create(registerDto);
    if (user.generatedPassword) {
      await this.userService.verifyUser(user);

      try {
        this.mailService.sendRegistrationPassword(
          registerDto.email,
          user.generatedPassword,
        );
      } catch (e) {
        throw new BadRequestException('Something went wrong');
      }
    }
    return user;
  }

  async requestResetPassword(userEmailDto: UserEmailDto) {
    const { email } = userEmailDto;
    const user: User = await this.userService.findByEmail(email);
    if (!user) {
      throw new BadRequestException("User with given email doesn't exist.");
    }

    const payload = { id: user.id, email: user.email };

    const resetPasswordToken = this.jwtService.sign(payload, {
      expiresIn: expirationConstants.resetPasswordExpiration,
      secret: user.password,
    });

    try {
      this.mailService.sendResetPasswordToken(user.email, resetPasswordToken);
    } catch (e) {
      throw new BadRequestException('Something went wrong.');
    }
  }

  async resetPassword(
    tokenQueryDto: TokenQueryDto,
    resetPasswordDto: ResetPasswordDto,
  ) {
    const { token } = tokenQueryDto;

    const payload: JwtPayloadDto = this.jwtService.decode(token);

    const user: User = await this.userService.findByEmail(payload.email);
    if (!user) {
      throw new BadRequestException("User with given email doesn't exist.");
    }

    try {
      await this.jwtService.verifyAsync(token, { secret: user.password });
    } catch (e) {
      throw new UnauthorizedException('Invalid token.');
    }

    await this.userService.changePassword(user.id, resetPasswordDto);

    return this.jwtSignTokens({ id: user.id, email: user.email });
  }

  async requestVerification(userEmailDto: UserEmailDto) {
    const { email } = userEmailDto;

    const user: User = await this.userService.findByEmail(email);
    if (!user) {
      throw new BadRequestException("User with given email doesn't exist.");
    }

    if (user.isVerified) {
      throw new BadRequestException('Email is already verified.');
    }

    const payload = { id: user.id, email: user.email };

    const verifyEmailToken = this.jwtService.sign(payload, {
      expiresIn: expirationConstants.verifyEmailExpiration,
      secret: user.password,
    });
    try {
      await this.mailService.sendVerificationEmail(email, verifyEmailToken);
    } catch (e) {
      throw new BadRequestException('Something went wrong.');
    }
  }

  async verify(tokenQueryDto: TokenQueryDto) {
    const { token } = tokenQueryDto;

    const payload: JwtPayloadDto = this.jwtService.decode(token);

    const user: User = await this.userService.findByEmail(payload.email);

    if (!user) {
      throw new BadRequestException("User with given email doesn't exist.");
    }

    if (user.isVerified) {
      throw new BadRequestException('Email is already verified.');
    }

    try {
      await this.jwtService.verifyAsync(token, { secret: user.password });
    } catch (e) {
      throw new UnauthorizedException('Invalid token.');
    }

    await this.userService.verifyUser(user);

    return true;
  }

  async login(req, loginDto: LoginDto) {
    const user = await this.userService.findByEmail(loginDto.email);

    if (!user) throw new BadRequestException("User doesn't exist.");

    if (user.isBlocked) throw new BadRequestException('User is blocked.');

    if (!(await bcrypt.compare(loginDto.password, user.password)))
      throw new UnauthorizedException('Wrong password');

    // if (isAdmin(user) && req.appMode !== AccessType.ADMIN)
    //   throw new UnauthorizedException();

    return isAdmin(user)
      ? await this.sendOtp(user, uuidv4())
      : this.jwtSignTokens({ id: user.id, email: user.email });
  }

  async sendOtp(user: User, sessionId: string) {
    const otp: Otp = await this.otpService.generate(user, sessionId);

    try {
      await this.mailService.sendOtpCode(user.email, otp.code);
    } catch (e) {
      throw new BadRequestException('Something went wrong.');
    }
    return { sessionId };
  }

  async verifyOtp(otpDto: OtpDto) {
    const otp: Otp = await this.otpService.findByCodeAndSession(
      otpDto.otp,
      otpDto.sessionId,
    );

    if (!otp) {
      throw new BadRequestException('Invalid OTP.');
    }

    if (await this.otpService.isExpired(otp)) {
      await this.otpService.delete(otp);
      throw new BadRequestException('OTP is expired.');
    }

    const user: User = await this.userService.findById(otp.user.id);

    await this.otpService.delete(otp);

    const payload: JwtPayloadDto = { id: user.id, email: user.email };

    return await this.jwtSignTokens(payload);
  }

  async refresh(tokens: JwtTokensDto) {
    try {
      let payload = await this.jwtService.verify(tokens.refreshToken, {
        secret: jwtConstants.refreshSecret,
      });

      if (await this.redisService.isTokenInBlacklisted(tokens.refreshToken)) {
        throw new BadRequestException('Token is blacklisted.');
      }

      await this.redisService.blacklistToken(
        tokens.refreshToken,
        expirationConstants.refreshExpirationInSecs,
      ),
        (payload = Object.fromEntries(
          Object.entries(payload).filter(
            ([key]) => !['iat', 'exp', 'nbf'].includes(key),
          ),
        ));

      const newTokens: JwtTokensDto = this.jwtSignTokens(payload);
      return newTokens;
    } catch (error) {
      throw new BadRequestException(error.message);
    }
  }
}
