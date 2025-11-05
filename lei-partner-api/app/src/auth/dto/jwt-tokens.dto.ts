import { ApiProperty } from '@nestjs/swagger';
import { IsJWT, IsOptional } from 'class-validator';

export class JwtTokensDto {
  @IsJWT()
  @IsOptional()
  accessToken: string;

  @IsJWT()
  @IsOptional()
  @ApiProperty()
  refreshToken: string;
}
