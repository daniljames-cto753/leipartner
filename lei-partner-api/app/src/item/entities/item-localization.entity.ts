import { Column, Entity, ManyToOne } from 'typeorm';
import { Item } from './item.entity';
import { BaseLocaleEntity } from '../../locale/entities/locale.entity';

@Entity()
export class ItemLocalization extends BaseLocaleEntity {
  @Column({ type: 'varchar', nullable: true })
  description: string;

  @ManyToOne(() => Item, (item) => item.locales, { onDelete: 'CASCADE' })
  item: Item;
}
