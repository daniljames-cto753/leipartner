import { Lei } from "src/lei/entities/lei.entity";
import { Order } from "src/order/entity/order.entity";
import { Column, Entity, OneToMany } from "typeorm";
import { BaseEntity } from "../../commons/entities/base-entity";

@Entity()
export class Customer extends BaseEntity{
    @Column({ unique: true })
    email: string;

    @Column({nullable: true})
    phone: string;

    @OneToMany(() => Lei, (lei) => lei.customer)
    leis: Lei[];

    @OneToMany(() => Order, (order) => order.customer)
    orders: Order[];
}
