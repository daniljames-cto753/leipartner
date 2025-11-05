import { IsString, IsEmail, IsOptional } from 'class-validator';

export class ContactUsDto {
  @IsString()
  firstName: string;

  @IsString()
  lastName: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsString()
  @IsOptional()
  subject: string;

  @IsString()
  message: string;
}
