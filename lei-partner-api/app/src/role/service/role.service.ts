import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Role } from '../entity/role.entity';
import { ILike, Repository } from 'typeorm';

@Injectable()
export class RoleService {
  constructor(
    @InjectRepository(Role) private readonly roleRepository: Repository<Role>,
  ) {}

  async findById(id: string) {
    const role: Role = await this.roleRepository.findOneBy({ id });
    if (!role) {
      throw new BadRequestException("Role with given id doesn't exist.");
    }
    return role;
  }

  async findByName(name: string) {
    const role: Role = await this.roleRepository.findOneBy({
      name: ILike(name),
    });
    if (!role) {
      throw new BadRequestException("Role with given name doesn't exist.");
    }
    return role;
  }
}
