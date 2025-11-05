import { Entity, Column, CreateDateColumn, ManyToOne, JoinColumn } from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';
import { Referral } from './referral.entity';
import { Order } from '../../order/entity/order.entity';

export enum ReferralUsageType {
  CREATE = 'create',
  RENEW = 'renew',
  TRANSFER = 'transfer'
}

@Entity('referral_usages')
export class ReferralUsage extends BaseEntity {
  @Column({ type: 'uuid' })
  referralId: string;

  @ManyToOne(() => Referral, { onDelete: 'CASCADE' })
  @JoinColumn({ name: 'referralId' })
  referral: Referral;

  @Column({ type: 'enum', enum: ReferralUsageType })
  usageType: ReferralUsageType;

  @Column({ type: 'varchar', length: 100 })
  leiNumber: string;

  @Column({ type: 'varchar', length: 100 })
  companyName: string;

  @Column({ type: 'varchar', length: 100 })
  userEmail: string;

  @Column({ type: 'json', nullable: true })
  requestData: Record<string, any>;

  @Column({ type: 'varchar', length: 50, nullable: true })
  ipAddress: string;

  @Column({ type: 'varchar', length: 200, nullable: true })
  userAgent: string;

  @Column({ type: 'uuid', nullable: true })
  orderId: string;

  @ManyToOne(() => Order, { nullable: true })
  @JoinColumn({ name: 'orderId' })
  order: Order;

  @CreateDateColumn()
  createdAt: Date;
} 