import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm';

@Entity('rapid_lei_notifications')
export class RapidLeiNotification {
  @PrimaryGeneratedColumn()
  id: number;

  @Column('text')
  data: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;
}
