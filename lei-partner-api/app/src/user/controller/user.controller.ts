import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';
import { UserService } from '../service/user.service';
import { CreateUserDto } from '../dto/create-user.dto';
import { ResetPasswordDto, UserEmailDto } from '../dto/reset-password.dto';
import { UpdateUserDto } from '../dto/update-user.dto';
import { Serialize } from '../../commons/interceptors/serialize.interceptor';
import { UserResponseDto } from '../dto/user-response.dto';
import { isAdmin } from '../../auth/decorators/isAdmin.decorator';
import { isPermitted } from '../../auth/decorators/permitted.decorator';
import { Auth } from '../../auth/decorators/auth.decorator';
import { CurrentUser } from '../../auth/decorators/current-user.decorator';
import { User } from '../entity/user.entity';

@Controller({ path: 'v1/user' })
@Serialize(UserResponseDto)
@ApiTags('User Controller')
export class UserController {
  constructor(private readonly userService: UserService) {}

  @Get()
  @isAdmin()
  async getAll() {
    return await this.userService.findAll();
  }

  @Get('/me')
  @Auth()
  async getCurrentUser(@CurrentUser() user: User) {
    return user;
  }

  @Get(':id')
  @isAdmin()
  async getById(@Param('id', ParseUUIDPipe) id: string) {
    return await this.userService.findById(id);
  }

  @Post()
  @isAdmin()
  async create(@Body() createUserDto: CreateUserDto) {
    return await this.userService.create(createUserDto);
  }

  @Patch(':id')
  @isPermitted()
  async update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() updateUserDto: UpdateUserDto,
  ) {
    return await this.userService.update(id, updateUserDto);
  }

  @Delete(':id')
  @isAdmin()
  async delete(@Param('id', ParseUUIDPipe) id: string) {
    return await this.userService.delete(id);
  }

  @Patch('/:id/email')
  @isPermitted()
  async changeEmail(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() userEmailDto: UserEmailDto,
  ) {
    return await this.userService.changeEmail(id, userEmailDto);
  }

  @Patch('/:id/password')
  @isPermitted()
  async changePassword(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() resetPasswordDto: ResetPasswordDto,
  ) {
    return await this.userService.changePassword(id, resetPasswordDto);
  }

  @Post('/:id/block')
  @isAdmin()
  async blockUser(@Param('id', ParseUUIDPipe) id: string) {
    return await this.userService.blockUser(id);
  }

  @Post('/:id/unblock')
  @isAdmin()
  async unBlockUser(@Param('id', ParseUUIDPipe) id: string) {
    return await this.userService.unBlockUser(id);
  }
}
