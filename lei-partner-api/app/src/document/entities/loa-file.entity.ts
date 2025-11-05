import { Lei } from '../../lei/entities/lei.entity';
import { Column, Entity, JoinColumn, ManyToOne } from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';


@Entity()
export class LoaFile extends BaseEntity{
  @Column()
  fileName: string;

  @Column()
  fileUrl: string;

  @Column()
  leiId: string;

  @ManyToOne(() => Lei, (lei) => lei.loaFiles, {onDelete: 'CASCADE'})
  @JoinColumn({name: "leiId"})
  lei: Lei;
}
