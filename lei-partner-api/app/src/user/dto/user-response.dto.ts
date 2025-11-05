import { Expose, Type } from 'class-transformer';
import { ValidateNested } from 'class-validator';
import { RoleResponseDto } from 'src/role/dto/role-response.dto';

export class UserResponseDto {
  @Expose()
  id: string;

  @Expose()
  name: string;

  @Expose()
  surname: string;

  @Expose()
  email: string;

  @Expose()
  phoneNumber: string;

  @Expose()
  isBlocked: boolean;

  @Expose()
  isVerified: boolean;

  @Expose()
  @ValidateNested()
  @Type(() => RoleResponseDto)
  roles: RoleResponseDto[];
}
