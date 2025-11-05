import { ApiProperty } from "@nestjs/swagger";
import { IsOptional, IsString, Length } from "class-validator";
import { LANG_CODE_LENGTH } from "../../language/constants/language.constant";

export class LanguageQueryDto{
    @ApiProperty()
    @IsOptional()
    @IsString()
    @Length(LANG_CODE_LENGTH, LANG_CODE_LENGTH)
    languageCode: string;
}