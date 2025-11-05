import { IsNumber, IsOptional, IsPositive } from 'class-validator';

export class CreateInvoiceDto {
  @IsNumber()
  @IsPositive()
  totalAmount: number;

  @IsNumber()
  @IsPositive()
  vatPercentage: number;

  @IsNumber()
  @IsPositive()
  vatAmount: number;

  @IsNumber()
  @IsPositive()
  grandTotal: number;

  @IsNumber()
  @IsPositive()
  @IsOptional()
  fastTrackFee?: number;
}