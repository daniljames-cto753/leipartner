import { Expose, Type } from "class-transformer";
import { ValidateNested } from "class-validator";
import { ItemLocaleResponseDto } from "./item-locale-response.dto";
import { CategoryResponseDto } from "../../category/dto/category-response.dto";

export class ItemResponseDto{
    @Expose()
    id: string;

    @Expose()
    priceByYear: number;

    @Expose()
    totalPrice: number;

    @Expose()
    duration: number;

    @Expose()
    isBestSeller: boolean;

    @Expose()
    @ValidateNested()
    @Type(() => CategoryResponseDto)
    category: CategoryResponseDto;

    @Expose()
    @ValidateNested()
    @Type(() => ItemLocaleResponseDto)
    locales!: ItemLocaleResponseDto[]; 
}
