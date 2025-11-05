import { IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddCommentToLeiDto {
  @IsNotEmpty()
  @ApiProperty()
  @IsString()
  orderTrackingCode: string;
  @IsNotEmpty()
  @ApiProperty()
  @IsString()
  userComments: string;
}
