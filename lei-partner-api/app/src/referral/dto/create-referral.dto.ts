import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength, MinLength } from 'class-validator';

export class CreateReferralDto {
  @IsString()
  @IsOptional()
  @MinLength(3)
  @MaxLength(20)
  @ApiProperty({ required: false, description: 'Custom referral code. If not provided, will be auto-generated' })
  code?: string;

  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({ description: 'Name for the referral code' })
  name: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, description: 'Description of the referral code' })
  description?: string;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, description: 'Creator of the referral code' })
  createdBy?: string;

  @IsOptional()
  @ApiProperty({ required: false, description: 'Additional metadata for the referral' })
  metadata?: Record<string, any>;
} 