import { Role } from "../../role/entity/role.entity";
import { Otp } from "../../auth/entity/otp.entity";
import { Column, Entity, JoinTable, ManyToMany, OneToMany } from "typeorm";
import { Lei } from "../../lei/entities/lei.entity";
import { BaseEntity } from "../../commons/entities/base-entity";
import { News } from "../../news/entities/news.entity";

@Entity()
export class User extends BaseEntity{
    @Column({ type: 'varchar' })
    name: string;

    @Column({ type: 'varchar' })
    surname: string;

    @Column({ type: 'varchar', unique: true })
    email: string;

    @Column({ type: 'varchar' })
    password: string;

    @Column({ type: 'varchar', nullable: true })
    phoneNumber: string;

    @Column({type: 'boolean', default: false})
    isVerified: boolean;

    @Column({type: 'boolean', default: false})
    isBlocked: boolean;

    @OneToMany(() => Otp, (otp) => otp.user)
    otps: Otp[]

    @ManyToMany(() => Role, (role) => role.users, {eager: true})
    @JoinTable({
      name: 'user_role',
      joinColumn: {
        name: 'userId',
        foreignKeyConstraintName: 'fkRoleUser',
      },
      inverseJoinColumn: {
        referencedColumnName: 'id',
        name: 'roleId',
        foreignKeyConstraintName: 'fkRoleRole',
      },
    })
    roles: Role[];

    @OneToMany(() => News, (news) => news.user)
    news: News[];
}