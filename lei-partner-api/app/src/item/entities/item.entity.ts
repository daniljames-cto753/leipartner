import { Column, Entity, ManyToOne, OneToMany, OneToOne } from 'typeorm';
import { ItemLocalization } from './item-localization.entity';
import { Category } from '../../category/entities/category.entity';
import { BaseEntity } from 'src/commons/entities/base-entity';
import { Order } from '../../order/entity/order.entity';

@Entity()
export class Item extends BaseEntity {
  @Column({ type: 'int' })
  priceByYear: number;

  @Column({ type: 'int' })
  totalPrice: number;

  @Column({ type: 'int' })
  duration: number;

  @Column({ type: 'boolean' })
  isBestSeller: boolean;

  @OneToMany(() => ItemLocalization, (locale) => locale.item, { eager: true })
  locales: ItemLocalization[];

  @ManyToOne(() => Category, (category) => category.items, {
    onDelete: 'CASCADE',
  })
  category: Category;

  @OneToMany(() => Order, (order) => order.lei)
  order: Order;
}
