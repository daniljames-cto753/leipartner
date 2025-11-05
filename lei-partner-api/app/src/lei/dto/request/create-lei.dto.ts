import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEmail,
  IsNotEmpty,
  IsNumber,
  IsObject,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { CreateCustomerDto } from '../../../customer/dto/create-customer.dto';

export class PaymentDto {
  @IsNotEmpty()
  @IsString()
  method: string;

  @IsNotEmpty()
  @IsNumber()
  amount: number;

  @IsNotEmpty()
  @IsString()
  currency: string;

  @IsOptional()
  @IsObject()
  methodOptions: Object;
}

export class AddressDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  firstName: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  lastName: string;

  @IsNotEmpty()
  @IsEmail()
  @ApiProperty()
  email: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  addressLine1: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  locality: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  region: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  country: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  postalCode: string;
}

export class CreateLeiDto extends CreateCustomerDto {
  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  itemId: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  companyName: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  companyNumber: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  searchId: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  companyId: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  leiNumber: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  legalJurisdiction: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  firstName: string;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  lastName: string;

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty()
  isLevel2DataAvailable: boolean;

  @IsOptional()
  @IsString()
  @ApiProperty()
  reportingExceptionReason: string;

  @IsNotEmpty()
  @IsNumber()
  @ApiProperty()
  multiYearSupport: number;

  @IsNotEmpty()
  @IsString()
  @ApiProperty()
  entityType: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  userComments: string;

  @IsOptional()
  @IsString()
  @ApiProperty()
  phone: string;

  // @IsNotEmpty()
  @IsOptional()
  @IsString()
  @ApiProperty()
  status: string;

  // @IsNotEmpty()
  @IsOptional()
  @ValidateNested()
  @Type(() => AddressDto)
  @ApiProperty()
  billingAddress: AddressDto;

  // @IsNotEmpty()
  @IsOptional()
  @ValidateNested()
  @Type(() => AddressDto)
  @ApiProperty()
  shippingAddress: AddressDto;

  @IsNotEmpty()
  @ValidateNested()
  @Type(() => PaymentDto)
  @ApiProperty()
  payment: PaymentDto;

  @IsNotEmpty()
  @ApiProperty()
  @IsBoolean()
  fastTrack: boolean;

  @IsOptional()
  @ApiProperty()
  @IsBoolean()
  autoRenew: boolean;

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
  @ApiProperty()
  vat: number;

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, description: 'Referral code for tracking' })
  referralCode?: string;
}
