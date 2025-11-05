import { RoleEnum } from "../../commons/enums/role.enum";
import { User } from "../../user/entity/user.entity";

export function isAdmin(user: User){
    return user.roles?.some((role) => role.name === RoleEnum.ADMIN);
}