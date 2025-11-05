import {IsBoolean, IsNotEmpty, IsString, Length} from "class-validator";
import { LANG_CODE_LENGTH } from "../constants/language.constant";
import { ApiProperty } from "@nestjs/swagger";

export class CreateLanguageDto {
    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    name: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsString()
    @Length(LANG_CODE_LENGTH, LANG_CODE_LENGTH)
    code: string;

    @ApiProperty()
    @IsNotEmpty()
    @IsBoolean()
    createAuto:boolean
}
