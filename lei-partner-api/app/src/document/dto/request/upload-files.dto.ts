import { Type } from "class-transformer";
import { IsArray, IsOptional, IsString, ValidateNested } from "class-validator";

export class DataDto{
    @IsOptional()
    @IsString()
    name: string;

    @IsOptional()
    @IsString()
    data: string;
}

export class UploadFilesDto{
    @IsOptional()
    @IsArray()
    @ValidateNested()
    @Type(() => DataDto)
    corroboratingData: DataDto[];

    @IsOptional()
    @IsArray()
    @ValidateNested()
    @Type(() => DataDto)
    eoaData: DataDto[];
}