import { Type } from 'class-transformer';
import {
  IsBoolean,
  IsEnum,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  ValidateNested,
} from 'class-validator';
import { OrderTypeEnum } from 'src/commons/enums/order-type.enum';
import { Customer } from 'src/customer/entities/customer.entity';
import { Lei } from 'src/lei/entities/lei.entity';

export class NewOrderDto {
  @Type(() => Lei)
  @ValidateNested()
  @IsOptional()
  lei?: Lei;

  @Type(() => Customer)
  @ValidateNested()
  @IsNotEmpty()
  customer: Customer;

  @IsString()
  @IsNotEmpty()
  item: string;

  @IsEnum(OrderTypeEnum)
  @IsNotEmpty()
  orderType: OrderTypeEnum;

  @IsOptional()
  @IsString()
  leiNumber: string;

  @IsOptional()
  @IsBoolean()
  autoRenew?: boolean;

  @IsOptional()
  @IsBoolean()
  fastTrack?: boolean;

  @IsOptional()
  @IsNumber()
  vat?: number;

  @IsOptional()
  @IsString()
  referralCode?: string;
}
