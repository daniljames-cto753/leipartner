import { Entity, OneToMany, PrimaryGeneratedColumn } from 'typeorm';
import { CategoryLocalization } from './category-localization.entity';
import { Item } from '../../item/entities/item.entity';
import { BaseEntity } from '../../commons/entities/base-entity';

@Entity()
export class Category extends BaseEntity {
  @OneToMany(() => CategoryLocalization, (locale) => locale.category, {
    eager: true,
  })
  locales: CategoryLocalization[];

  @OneToMany(() => Item, (item) => item.category, { eager: true })
  items: Item[];
}
