import { Column, Entity } from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';


@Entity()
export class Gleif extends BaseEntity{
  @Column({ type: 'varchar' })
  name: string;

  @Column({ type: 'varchar', unique: true })
  lei: string;
  @Column({ type: 'varchar' })
  country: string;

  @Column({ type: 'varchar' })
  status: string;

  @Column({ type: 'json' })
  address: JSON;
  @Column({ type: 'json' })
  registration: JSON;
}
