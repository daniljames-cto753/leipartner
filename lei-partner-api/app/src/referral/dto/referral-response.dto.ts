import { ApiProperty } from '@nestjs/swagger';

export class ReferralResponseDto {
  @ApiProperty()
  id: string;

  @ApiProperty()
  code: string;

  @ApiProperty()
  name: string;

  @ApiProperty({ required: false })
  description?: string;

  @ApiProperty()
  usageCount: number;

  @ApiProperty()
  isActive: boolean;

  @ApiProperty({ required: false })
  createdBy?: string;

  @ApiProperty({ required: false })
  metadata?: Record<string, any>;

  @ApiProperty()
  createdAt: Date;

  @ApiProperty()
  updatedAt: Date;
} 