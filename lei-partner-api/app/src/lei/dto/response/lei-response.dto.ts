import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { UserResponseDto } from '../../../user/dto/user-response.dto';

export class LeiResponseDto {
  @Expose()
  companyName: string;

  @Expose()
  companyNumber: string;

  @Expose()
  searchId: string;

  @Expose()
  companyId: string;

  @Expose()
  legalJurisdiction: string;

  @Expose()
  firstName: string;

  @Expose()
  lastName: string;

  @Expose()
  isLevel2DataAvailable: boolean;

  @Expose()
  reportingExceptionReason: string;

  @Expose()
  multiYearSupport: number;

  @Expose()
  entityType: string;

  @Expose()
  userComments: string;

  @Expose()
  status: string;

  @Expose()
  paymentUrl: string;

  @Expose()
  @ValidateNested()
  @Type(() => UserResponseDto)
  user: UserResponseDto;
}
