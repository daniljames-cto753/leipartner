import { Expose, Type } from "class-transformer";
import { ValidateNested } from "class-validator";
import { MenuItemLocaleResponseDto } from "./menu-item-locale-response.dto";

export class MenuItemResponseDto{
    @Expose()
    id: string;

    @Expose()
    url: string;

    @Expose()
    position: string;
    
    @Expose()
    @ValidateNested()
    @Type(() => MenuItemLocaleResponseDto)
    locales: MenuItemLocaleResponseDto[]; 
}
