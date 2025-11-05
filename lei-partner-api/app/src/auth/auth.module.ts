import { Module } from '@nestjs/common';
import { AuthService } from './service/auth.service';
import { AuthController } from './controller/auth.controller';
import { UserModule } from '../user/user.module';
import { JwtModule } from '@nestjs/jwt';
import { CustomRedisModule } from '../redis/custom-redis.module';
import { PassportModule } from '@nestjs/passport';
import { JwtGuard } from './guards/jwt.guard';
import { MailModule } from '../mail/mail.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Otp } from './entity/otp.entity';
import { OtpService } from './service/otp.service';
import { AdminGuard } from './guards/admin.guard';
import { AdminKeyGuard } from './guards/admin-key.guard';
import { PermittedGuard } from './guards/permitted.guard';
import { ClientKeyGuard } from './guards/client-key.guard';
import { OwnershipGuard } from './guards/ownership.guard';
import { LeiModule } from '../lei/lei.module';

@Module({
  imports: [
    JwtModule.register({}),
    PassportModule.register({}),
    TypeOrmModule.forFeature([Otp]),
    UserModule,
    CustomRedisModule,
    MailModule,
    LeiModule
  ],
  controllers: [AuthController],
  providers: [
    AuthService,
    JwtGuard,
    AdminGuard,
    AdminKeyGuard,
    PermittedGuard,
    ClientKeyGuard,
    OwnershipGuard,
    OtpService,
  ],
  exports: [PassportModule, JwtGuard, AdminGuard, AdminKeyGuard, PermittedGuard, ClientKeyGuard, OwnershipGuard],
})
export class AuthModule {}
