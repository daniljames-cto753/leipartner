import { Column, Entity, ManyToOne, Unique } from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';
import { Language } from '../../language/entities/language.entity';

@Entity()
@Unique(['name', 'language'])
export class PageTranslation extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'jsonb' })
  translation: Object;

  @ManyToOne(() => Language, { eager: true })
  language: Language;
}
