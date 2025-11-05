import { BaseEntity } from "src/commons/entities/base-entity";
import { Language } from "../../language/entities/language.entity";
import { ManyToOne } from "typeorm";

export class BaseLocaleEntity extends BaseEntity {
    @ManyToOne(() => Language, {eager: true})
    language: Language;
}
