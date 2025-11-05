import { BaseLocaleEntity } from '../../locale/entities/locale.entity';
import { Column, Entity, ManyToOne } from 'typeorm';
import { News } from './news.entity';

@Entity()
export class NewsLocalization extends BaseLocaleEntity {
  @Column({ nullable: true })
  title: string;

  @Column({ nullable: true })
  text: string;

  @Column({ nullable: true, default: '' })
  metaTitle: string;

  @Column({ nullable: true, default: '' })
  metaDescription: string;

  @ManyToOne(() => News, (news) => news.locales)
  news: News;
}
