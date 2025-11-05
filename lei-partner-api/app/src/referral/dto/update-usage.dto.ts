import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsEnum } from 'class-validator';
import { ReferralUsageType } from '../entity/referral-usage.entity';

export class UpdateUsageDto {
  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'LEI number associated with the order' })
  leiNumber: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Company name' })
  companyName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'User email address' })
  userEmail: string;

  @IsEnum(ReferralUsageType)
  @ApiProperty({ 
    description: 'Type of usage',
    enum: ReferralUsageType,
    example: ReferralUsageType.CREATE
  })
  usageType: ReferralUsageType;
} 