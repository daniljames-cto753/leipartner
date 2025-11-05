import { Column, Entity, JoinTable, ManyToMany, PrimaryGeneratedColumn } from "typeorm";
import { User } from "../../user/entity/user.entity";
import { BaseEntity } from "src/commons/entities/base-entity";

@Entity()
export class Role extends BaseEntity{
  @Column({ type: 'varchar' })
  name: string;

  @ManyToMany(() => User, (user) => user.roles)
  @JoinTable({
    name: 'user_role',
    joinColumn: {
      name: 'roleId',
      foreignKeyConstraintName: 'fkRoleRole',
    },
    inverseJoinColumn: {
      referencedColumnName: 'id',
      name: 'userId',
      foreignKeyConstraintName: 'fkRoleUser',
    },
  })
  users: User[];
  
}