import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { Category } from './category.entity';
import { BaseLocaleEntity } from '../../locale/entities/locale.entity';

@Entity()
export class CategoryLocalization extends BaseLocaleEntity {
  @Column({ type: 'varchar', nullable: true })
  name: string;

  @ManyToOne(() => Category, (category) => category.locales, {
    onDelete: 'CASCADE',
  })
  category: Category;
}
