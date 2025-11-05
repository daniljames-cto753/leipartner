import { Customer } from 'src/customer/entities/customer.entity';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  OneToMany,
  OneToOne,
  UpdateDateColumn,
} from 'typeorm';
import { BaseEntity } from '../../commons/entities/base-entity';
import { CorroboratingFile } from '../../document/entities/corroborating-file.entity';
import { EoaFile } from '../../document/entities/eoa-file.entity';
import { LoaFile } from '../../document/entities/loa-file.entity';
import { Order } from '../../order/entity/order.entity';

@Entity()
export class Lei extends BaseEntity {
  @Column()
  companyName: string;

  @Column()
  companyNumber: string;

  @Column({ nullable: true })
  searchId: string;

  @Column({ nullable: true })
  companyId: string;

  @Column()
  legalJurisdiction: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  isLevel2DataAvailable: boolean;

  @Column({ nullable: true })
  isLevel1DataSame: boolean;

  @Column({ nullable: true })
  reportingExceptionReason: string;

  @Column()
  multiYearSupport: number;

  @Column()
  entityType: string;

  @Column()
  userComments: string;

  @Column({ nullable: true })
  companyAddress: string;

  @Column({ nullable: true })
  status: string;

  @Column({ nullable: true })
  hasParent: boolean;

  @Column({ nullable: true, type: 'json' })
  parentDetails: JSON;

  @CreateDateColumn()
  createdAt: Date;

  @UpdateDateColumn()
  updatedAt: Date;

  @OneToMany(() => LoaFile, (loaFile) => loaFile.lei)
  loaFiles: LoaFile[];

  @OneToMany(() => EoaFile, (eoaFile) => eoaFile.lei)
  eoaFiles: EoaFile[];

  @OneToMany(
    () => CorroboratingFile,
    (corroboratingFile) => corroboratingFile.lei,
  )
  corroboratingFiles: CorroboratingFile[];

  @OneToOne(() => Order, (order) => order.lei)
  order: Order;

  @ManyToOne(() => Customer, (customer) => customer.leis)
  customer: Customer;
}
