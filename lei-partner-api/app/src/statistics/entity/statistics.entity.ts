import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';

@Entity()
export class Statistics extends BaseEntity {
  @Column({ type: 'decimal' })
  total: number;

  @Column({ type: 'decimal' })
  last30Days: number;

  @Column({ type: 'varchar' })
  lastLeiName: string;

  @Column({ type: 'varchar' })
  lastLeiCode: string;
}
