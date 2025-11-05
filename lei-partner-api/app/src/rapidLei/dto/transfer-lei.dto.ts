import { ApiProperty } from '@nestjs/swagger';
import {
  IsBoolean,
  isNotEmpty,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CorroboratingFile } from '../../document/entities/corroborating-file.entity';
import { LoaFile } from '../../document/entities/loa-file.entity';
import { Type } from 'class-transformer';
import { AddressDto, PaymentDto } from '../../lei/dto/request/create-lei.dto';

export class TransferLeiDto {
  @IsString()
  @ApiProperty()
  itemId: string;

  @IsString()
  @IsNotEmpty()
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

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  leiNumber: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  status: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  legalJurisdiction: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  lastName: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  phone: string;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty()
  isLevel2DataAvailable: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty()
  reportingExceptionReason: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  multiYearSupport: number;

  @IsString()
  @IsOptional()
  @ApiProperty()
  entityType: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  userComments: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  notificationUrl: string;

  @IsString()
  @IsOptional()
  @ApiProperty()
  notificationToken: string;

  @IsOptional()
  loaFile: LoaFile;

  @IsOptional()
  corroboratingFiles: CorroboratingFile[];

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => AddressDto)
  @ApiProperty()
  billingAddress: AddressDto;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => AddressDto)
  @ApiProperty()
  shippingAddress: AddressDto;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PaymentDto)
  @ApiProperty()
  payment: PaymentDto;

  @IsOptional()
  @ApiProperty()
  locale: 'et' | 'en';

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, description: 'Referral code for tracking' })
  referralCode?: string;

  constructor(lei: Partial<TransferLeiDto>) {
    Object.assign(this, lei);
  }
}
