import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CorroboratingFile } from '../../document/entities/corroborating-file.entity';
import { AddressDto, PaymentDto } from '../../lei/dto/request/create-lei.dto';
import { LoaFile } from 'src/document/entities/loa-file.entity';

export class RenewLeiDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  itemId: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  email: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  companyName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  companyNumber: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  reportingExceptionReason: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  leiNumber: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  legalJurisdiction: string;

  @IsOptional()
  @IsBoolean()
  @ApiProperty()
  isLevel2DataAvailable: boolean;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty()
  isLevel1DataSame: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty()
  status: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  notificationUrl: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  notificationToken: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  userComments: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  entityType: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  firstName: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  lastName: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  multiYearSupport: number;

  @IsOptional()
  loaFile: LoaFile;

  @IsOptional()
  corroboratingFiles: CorroboratingFile[];

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressDto)
  @ApiProperty()
  billingAddress: AddressDto;

  @IsOptional()
  @ValidateNested()
  @Type(() => AddressDto)
  @ApiProperty()
  shippingAddress: AddressDto;

  @IsNotEmpty()
  @ApiProperty()
  @IsBoolean()
fastTrack: boolean;

  @IsOptional()
  @ApiProperty()
  @IsBoolean()
  autoRenew: boolean;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PaymentDto)
  @ApiProperty()
  payment: PaymentDto;

  @IsOptional()
  @ApiProperty()
  parentDetails: JSON;

  @IsOptional()
  @ApiProperty()
  ultimateDetails: JSON;

  @IsOptional()
  @ApiProperty()
  locale: 'et' | 'en';

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, description: 'Referral code for tracking' })
  referralCode?: string;

  constructor(lei: Partial<RenewLeiDto>) {
    Object.assign(this, lei);
  }
}
