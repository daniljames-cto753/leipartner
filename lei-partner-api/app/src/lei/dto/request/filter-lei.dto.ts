import { IsDateString, IsOptional, IsUUID } from 'class-validator';

export class FilterLeiDto {
  @IsOptional()
  @IsDateString()
  startDate: Date;

  @IsOptional()
  @IsDateString()
  endDate: Date;

  @IsOptional()
  @IsUUID()
  userId: string;
}
