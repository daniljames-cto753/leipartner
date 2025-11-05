import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsUUID } from 'class-validator';

export class LinkOrderDto {
  @IsUUID()
  @IsNotEmpty()
  @ApiProperty({ description: 'Order ID to link to referral' })
  orderId: string;

  @IsString()
  @IsNotEmpty()
  @ApiProperty({ description: 'Referral code to link the order to' })
  referralCode: string;
} 