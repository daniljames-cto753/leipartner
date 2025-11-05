import { ApiProperty } from '@nestjs/swagger';
import { IsOptional, IsString, IsBoolean } from 'class-validator';
import { Transform } from 'class-transformer';

export class FilterReferralDto {
  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, description: 'Search by code or name' })
  search?: string;

  @IsOptional()
  @Transform(({ value }) => value === 'true')
  @IsBoolean()
  @ApiProperty({ required: false, description: 'Filter by active status' })
  isActive?: boolean;

  @IsString()
  @IsOptional()
  @ApiProperty({ required: false, description: 'Filter by creator' })
  createdBy?: string;

  @IsOptional()
  @ApiProperty({ required: false, description: 'Sort by field (code, name, usageCount, createdAt)' })
  sortBy?: 'code' | 'name' | 'usageCount' | 'createdAt';

  @IsOptional()
  @ApiProperty({ required: false, description: 'Sort order (asc, desc)', default: 'desc' })
  sortOrder?: 'asc' | 'desc';

  @IsOptional()
  @ApiProperty({ required: false, description: 'Page number', default: 1 })
  page?: number;

  @IsOptional()
  @ApiProperty({ required: false, description: 'Items per page', default: 10 })
  limit?: number;
} 