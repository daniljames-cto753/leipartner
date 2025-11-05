import { Expose, Type } from "class-transformer";
import { ValidateNested } from "class-validator";
import { CategoryLocaleResponseDto } from "./category-locale-response.dto";

export class CategoryResponseDto{
    @Expose()
    id: string;
    
    @Expose()
    @ValidateNested()
    @Type(() => CategoryLocaleResponseDto)
    locales: CategoryLocaleResponseDto[]; 
}
