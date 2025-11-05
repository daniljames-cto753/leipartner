import { IsArray, IsOptional, IsString } from 'class-validator';

export class FilesRequestDto {
  @IsOptional()
  @IsArray()
  eoa: Express.Multer.File[] = [];

  @IsOptional()
  @IsArray()
  loa: Express.Multer.File[] = [];

  @IsOptional()
  @IsArray()
  corroborating: Express.Multer.File[] = [];

  @IsOptional()
  @IsArray()
  asset: Express.Multer.File[] = [];

  @IsOptional()
  @IsArray()
  content: Express.Multer.File[] = [];

  @IsOptional()
  thumbnail: Express.Multer.File[] = [];

  @IsOptional()
  banner: Express.Multer.File[] = [];
}
