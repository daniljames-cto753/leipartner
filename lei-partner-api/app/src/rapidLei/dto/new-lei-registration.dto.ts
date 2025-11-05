import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean, IsNotEmpty, IsNumber, IsOptional, IsString } from 'class-validator';
class LoaFile {
  fileName: string;
  fileUrl: string;
}
class CorroboratingFiles extends LoaFile {
  fileData: string;
}
export class NewLeiRegistrationDto {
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
  searchId: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  companyId: string;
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

  @IsNotEmpty()
  @IsBoolean()
  @ApiProperty()
  isLevel2DataAvailable: boolean;

  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  reportingExceptionReason: string;

  @IsNumber()
  @IsNotEmpty()
  @ApiProperty()
  multiYearSupport: number;
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  entityType: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  userComments: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  notificationUrl: string;
  @IsString()
  @IsNotEmpty()
  @ApiProperty()
  notificationToken: string;
  
  @IsNotEmpty()
  loaFile: LoaFile;

  @IsNotEmpty()
  corroboratingFiles: CorroboratingFiles[];

  @IsOptional()
  @IsString()
  @ApiProperty({ required: false, description: 'Referral code for tracking' })
  referralCode?: string;

  constructor(lei: Partial<NewLeiRegistrationDto>) {
    Object.assign(this, lei);
  }
}
