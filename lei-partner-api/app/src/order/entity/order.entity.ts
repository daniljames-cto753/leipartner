import { Customer } from 'src/customer/entities/customer.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToOne,
} from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';
import { Item } from '../../item/entities/item.entity';
import { Lei } from '../../lei/entities/lei.entity';
import { OrderTypeEnum } from '../../commons/enums/order-type.enum';
import { Invoice } from 'src/invoice/entity/invoice.entity';
import { IsOptional } from 'class-validator';
import { Referral } from '../../referral/entity/referral.entity';

@Entity()
export class Order extends BaseEntity {
  @Column({ nullable: true })
  trackingId: string;

  @Column({ nullable: true })
  paymentStatus: string;

  @Column({ type: 'enum', enum: OrderTypeEnum, nullable: true })
  type: OrderTypeEnum;

  @Column({ nullable: true })
  leiNumber: string;

  @OneToOne(() => Lei, (lei) => lei.order, { nullable: true })
  @JoinColumn()
  lei: Lei;

  @ManyToOne(() => Item, (item) => item.order, { nullable: true })
  @JoinColumn()
  item: Item;

  @ManyToOne(() => Customer, (customer) => customer.orders)
  @JoinColumn()
  customer: Customer;

  @OneToOne(() => Invoice, (invoice) => invoice.order)
  @JoinColumn()
  invoice: Invoice;

  @ManyToOne(() => Referral, { nullable: true })
  @JoinColumn()
  referral: Referral;

  @Column({ nullable: true })
  referralCode: string;

  @Column({ nullable: true })
  renewalDate: Date;

  @Column({ default: 'en' })
  locale?: 'en' | 'et';

  @Column({ nullable: true })
  vat?: number;
  
  @CreateDateColumn()
  createdAt: Date;
}
