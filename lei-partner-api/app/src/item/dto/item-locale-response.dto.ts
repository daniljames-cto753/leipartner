import { Expose } from "class-transformer";
import { LocaleResponseDto } from "../../locale/dto/locale-response.dto";

export class ItemLocaleResponseDto extends LocaleResponseDto{
    @Expose()
    description: string;
}