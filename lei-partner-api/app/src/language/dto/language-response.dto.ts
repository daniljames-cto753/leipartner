import { Expose } from "class-transformer";

export class LanguageResponseDto{
    @Expose()
    id: string;

    @Expose()
    name: string;

    @Expose()
    code: string;
}