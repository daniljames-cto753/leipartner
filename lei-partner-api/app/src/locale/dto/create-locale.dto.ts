import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, Length } from "class-validator";
import { LANG_CODE_LENGTH } from "../../language/constants/language.constant";
import { Expose } from "class-transformer";

export class CreateLocaleDto{
    @ApiProperty()
    @Expose()
    @IsNotEmpty()
    @IsString()
    @Length(LANG_CODE_LENGTH, LANG_CODE_LENGTH)
    languageCode: string;
}