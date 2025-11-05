import { BaseLocaleEntity } from "../../locale/entities/locale.entity";
import { Column, Entity, ManyToOne } from "typeorm";
import { MenuItem } from "./menu-item.entity";

@Entity()
export class MenuItemLocalization extends BaseLocaleEntity{
    @Column({type: 'varchar', nullable: true})
    name: string;

    @ManyToOne(() => MenuItem, (menuItem) => menuItem.locales)
    menuItem: MenuItem;
}