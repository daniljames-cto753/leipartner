import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { MenuItemLocalization } from "./menu-item-localization.entity";
import { BaseEntity } from "src/commons/entities/base-entity";

@Entity()
export class MenuItem extends BaseEntity{
    @Column()
    position: number;

    @Column({type: 'varchar'})
    url: string;

    @OneToMany(() => MenuItemLocalization, (locale) => locale.menuItem, {eager: true})
    locales: MenuItemLocalization[];
}
