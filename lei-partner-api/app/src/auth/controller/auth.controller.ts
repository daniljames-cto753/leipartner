import { Body, Controller, Post, Query, Req } from '@nestjs/common';
import { AuthService } from '../service/auth.service';
import { RegisterDto } from '../dto/register.dto';
import { Serialize } from '../../commons/interceptors/serialize.interceptor';
import { UserResponseDto } from '../../user/dto/user-response.dto';
import { LoginDto } from '../dto/login.dto';
import { JwtTokensDto } from '../dto/jwt-tokens.dto';
import { ApiTags } from '@nestjs/swagger';
import {
  UserEmailDto,
  ResetPasswordDto,
  TokenQueryDto,
} from '../../user/dto/reset-password.dto';
import { OtpDto } from '../dto/otp.dto';
import { Web } from '../decorators/web.decorator';
import { isAdmin } from '../decorators/isAdmin.decorator';
import { AccessType } from 'src/commons/enums/access-type.enum';

@Controller({
  path: 'v1/auth',
})
@ApiTags('Auth Controller')
// @Web(AccessType.MIX)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/register')
  @Serialize(UserResponseDto)
  async register(@Body() registerDto: RegisterDto) {
    return await this.authService.register(registerDto);
  }

  @Post('/login')
  async login(@Req() request, @Body() loginDto: LoginDto) {
    return await this.authService.login(request, loginDto);
  }

  @Post('/refresh')
  async refresh(@Body() jwtTokensDto: JwtTokensDto) {
    return await this.authService.refresh(jwtTokensDto);
  }

  @Post('/reset-password')
  async requestResetPassword(@Body() userEmailDto: UserEmailDto) {
    return await this.authService.requestResetPassword(userEmailDto);
  }

  @Post('/password')
  async resetPassword(
    @Query() tokenQueryDto: TokenQueryDto,
    @Body() resetPasswordDto: ResetPasswordDto,
  ) {
    return await this.authService.resetPassword(
      tokenQueryDto,
      resetPasswordDto,
    );
  }

  @Post('/verification-email')
  async sendVerificationEmail(@Body() userEmailDto: UserEmailDto) {
    return await this.authService.requestVerification(userEmailDto);
  }

  @Post('/verify-email')
  async verifyEmail(@Query() tokenQueryDto: TokenQueryDto) {
    return await this.authService.verify(tokenQueryDto);
  }

  @Post('/verify-otp')
  async verifyOtp(@Query() otpDto: OtpDto) {
    return await this.authService.verifyOtp(otpDto);
  }
}
