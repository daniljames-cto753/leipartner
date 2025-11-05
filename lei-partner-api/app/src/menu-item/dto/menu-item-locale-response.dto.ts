import { Expose } from "class-transformer";
import { LocaleResponseDto } from "../../locale/dto/locale-response.dto";

export class MenuItemLocaleResponseDto extends LocaleResponseDto{
    @Expose()
    name: string;
}