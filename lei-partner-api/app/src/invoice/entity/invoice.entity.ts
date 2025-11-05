import {
  Entity,
  Column,
  ManyToOne,
  CreateDateColumn,
  DeleteDateColumn,
  OneToOne,
  JoinColumn,
} from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';
import { Order } from 'src/order/entity/order.entity';

@Entity()
export class Invoice extends BaseEntity {
  @Column()
  invoiceNumber: string;

  @Column('decimal', { precision: 10, scale: 2 })
  totalAmount: number;

  @Column('decimal', { precision: 5, scale: 2 })
  vatPercentage: number;

  @Column('decimal', { precision: 10, scale: 2 })
  vatAmount: number;

  @Column('decimal', { precision: 10, scale: 2 })
  grandTotal: number;

  @Column('decimal', { precision: 10, scale: 2, nullable: true })
  fastTrackFee: number;

  @CreateDateColumn()
  createdAt: Date;

  @DeleteDateColumn()
  deletedAt: Date;

  @OneToOne(() => Order, (order) => order.invoice)
  order: Order;
}
