import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { News } from './news.entity';
import { BaseEntity } from '../../commons/entities/base-entity';
import { ImageType } from '../../commons/enums/image-type.enum';

@Entity()
export class Image extends BaseEntity {
  @Column({
    type: 'enum',
    enum: ImageType,
  })
  type: ImageType;

  @Column()
  url: string;

  @Column()
  slug: string;

  @Column()
  newsId: string;

  @ManyToOne(() => News, (news) => news.images)
  @JoinColumn({ name: 'newsId' })
  news: News;
}
