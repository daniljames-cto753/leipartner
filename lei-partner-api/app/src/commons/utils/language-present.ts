import { BaseLocaleEntity } from "../../locale/entities/locale.entity";

export function isLanguagePresent(languageCode: string, locales: BaseLocaleEntity[]){
    return locales?.some((locale: BaseLocaleEntity) => locale.language?.code === languageCode);
}