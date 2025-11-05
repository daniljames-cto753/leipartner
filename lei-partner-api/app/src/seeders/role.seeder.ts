import { InjectRepository } from "@nestjs/typeorm";
import { Seeder } from "nestjs-seeder";
import { Role } from "../role/entity/role.entity";
import { Repository } from "typeorm";
import { RoleEnum } from "src/commons/enums/role.enum";

export class RoleSeeder implements Seeder{
    constructor(@InjectRepository(Role) private readonly roleRepository: Repository<Role>){}

    async seed(){
        const roles: Partial<Role>[] = [
            {name: RoleEnum.ADMIN},
            {name: RoleEnum.MEMBER},
        ] 

        for(const role of roles){
            const { name } = role;
            if(!(await this.roleRepository.findOneBy({name}))){
                await this.roleRepository.save(role);
            }
        }
        return 'Roles are seeded.';
    }
    async drop(){
        return await this.roleRepository.delete({});
    }
}