import { BaseEntity } from '../../commons/entities/base-entity';
import { Lei } from '../../lei/entities/lei.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';

@Entity()
export class CorroboratingFile extends BaseEntity{
  @Column()
  fileName: string;

  @Column()
  fileUrl: string;

  @Column({nullable: true})
  fileData: string;

  @Column()
  leiId: string;

  @ManyToOne(() => Lei, (lei) => lei.corroboratingFiles, {onDelete: 'CASCADE'})
  @JoinColumn({name: "leiId"})
  lei: Lei;
}
