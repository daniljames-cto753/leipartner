import { IsNotEmpty, IsString } from "class-validator";
import { CreateLocaleDto } from "../../locale/dto/create-locale.dto";
import { ApiProperty } from "@nestjs/swagger";
import { Expose } from "class-transformer";

export class CreateCategoryLocaleDto extends CreateLocaleDto{
    @ApiProperty()
    @Expose()
    @IsNotEmpty()
    @IsString()
    name: string;
}