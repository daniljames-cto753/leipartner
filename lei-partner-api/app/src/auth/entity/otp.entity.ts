import { BaseEntity } from 'src/commons/entities/base-entity';
import { User } from '../../user/entity/user.entity';
import { Column, Entity, ManyToOne, PrimaryGeneratedColumn } from 'typeorm';

@Entity()
export class Otp extends BaseEntity {
  @Column({ type: 'varchar' })
  sessionId: string;

  @Column({ type: 'int' })
  code: number;

  @Column({ type: 'timestamp' })
  expirationTime: Date;

  @ManyToOne(() => User, (user) => user.otps, { eager: true })
  user: User;
}
