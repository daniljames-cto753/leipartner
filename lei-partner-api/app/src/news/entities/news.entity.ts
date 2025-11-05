import { BaseEntity } from '../../commons/entities/base-entity';
import { User } from '../../user/entity/user.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  UpdateDateColumn,
} from 'typeorm';
import { NewsLocalization } from './news-localization.entity';
import { Image } from './image.entity';

@Entity()
export class News extends BaseEntity {
  @Column({ default: false })
  isPublished: boolean;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @ManyToOne(() => User, (user) => user.news)
  user: User;

  @OneToMany(() => NewsLocalization, (newsLocale) => newsLocale.news, {
    eager: true,
  })
  locales: NewsLocalization[];

  @OneToMany(() => Image, (image) => image.news, { eager: true })
  images: Image[];

  @Column({ type: 'varchar', nullable: false })
  slug: string;
}
