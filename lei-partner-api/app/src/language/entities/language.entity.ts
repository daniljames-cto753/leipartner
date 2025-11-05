import { Column, Entity, PrimaryGeneratedColumn } from "typeorm";
import { LANG_CODE_LENGTH } from "../constants/language.constant";
import { BaseEntity } from "../../commons/entities/base-entity";

@Entity()
export class Language extends BaseEntity {
    @Column({type: 'varchar'})
    name: string;

    @Column({type: 'varchar', length:LANG_CODE_LENGTH, unique: true})
    code: string;
}
