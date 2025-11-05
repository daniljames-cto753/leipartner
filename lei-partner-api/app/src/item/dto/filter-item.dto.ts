import { IsOptional, IsUUID } from "class-validator";
import { LanguageQueryDto } from "../../commons/dto/language-query.dto";
import { ApiProperty } from "@nestjs/swagger";

export class FilterItemDto extends LanguageQueryDto{
    @IsOptional()
    @IsUUID()
    @ApiProperty()
    categoryId: string;
}