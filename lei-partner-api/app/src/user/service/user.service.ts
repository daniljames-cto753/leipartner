import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from '../entity/user.entity';
import { Repository } from 'typeorm';
import { CreateUserDto } from '../dto/create-user.dto';
import { RoleService } from '../../role/service/role.service';
import { Role } from '../../role/entity/role.entity';
import {
  comparePassword,
  generatePassword,
  hashPassword,
} from '../../auth/utils/password.util';
import { RoleEnum } from '../../commons/enums/role.enum';
import { ResetPasswordDto, UserEmailDto } from '../dto/reset-password.dto';
import { UpdateUserDto } from '../dto/update-user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly roleService: RoleService,
  ) {}

  async findAll() {
    return await this.userRepository.find();
  }

  async findByEmail(email: string) {
    return await this.userRepository.findOneBy({ email });
  }

  async findById(id: string) {
    const user: User = await this.userRepository.findOneBy({ id });
    if (!user) {
      throw new BadRequestException("User with given id doesn't exist.");
    }
    return user;
  }

  async create(createUserDto: Partial<CreateUserDto>) {
    const existingUser: User = await this.findByEmail(createUserDto.email);
    if (existingUser) {
      throw new BadRequestException('User with given email exists.');
    }

    let role: Role = await this.roleService.findByName(RoleEnum.MEMBER);
    let generatedPassword: string;

    if (createUserDto.role) {
      role = await this.roleService.findByName(createUserDto.role);
    }

    if (!createUserDto.password) {
      generatedPassword = generatePassword();
      createUserDto.password = generatedPassword;
    }
    createUserDto.password = await hashPassword(createUserDto.password);

    const user: User = this.userRepository.create(createUserDto);
    user.roles = [role];

    return { ...(await this.userRepository.save(user)), generatedPassword };
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user: User = await this.findById(id);

    Object.assign(user, updateUserDto);

    return await this.userRepository.save(user);
  }

  async delete(id: string) {
    const user: User = await this.findById(id);
    user.roles = [];
    await this.userRepository.save(user);
    await this.userRepository.delete({
      id: user.id,
    });
  }

  async changeEmail(id: string, userEmailDto: UserEmailDto) {
    const user: User = await this.findById(id);

    user.email = userEmailDto.email;
    user.isVerified = false;

    await this.userRepository.save(user);
  }

  async changePassword(id: string, resetPasswordDto: ResetPasswordDto) {
    const user: User = await this.findById(id);

    const { newPassword, newPasswordConfirm } = resetPasswordDto;

    if (newPassword !== newPasswordConfirm) {
      throw new BadRequestException('Passwords do not match.');
    }

    if (await comparePassword(newPassword, user.password)) {
      throw new BadRequestException(
        'New password must be different from old one.',
      );
    }

    const hashedPassword = await hashPassword(newPassword);

    user.password = hashedPassword;

    await this.userRepository.save(user);
  }

  async verifyUser(user: User) {
    user.isVerified = true;
    await this.userRepository.save(user);
  }

  async blockUser(id: string) {
    const user: User = await this.findById(id);
    user.isBlocked = true;
    await this.userRepository.save(user);
  }

  async unBlockUser(id: string) {
    const user: User = await this.findById(id);
    user.isBlocked = false;
    await this.userRepository.save(user);
  }
}
