import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength } from 'class-validator';

export class UpdateReferralDto {
  @IsString()
  @IsOptional()
  @MaxLength(100)
  @ApiProperty({ required: false, description: 'Name for the referral code' })
  name?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, description: 'Description of the referral code' })
  description?: string;

  @IsOptional()
  @ApiProperty({ required: false, description: 'Additional metadata for the referral' })
  metadata?: Record<string, any>;
} 