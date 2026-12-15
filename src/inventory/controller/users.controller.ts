import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Param,
  Delete,
  ParseIntPipe,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../service/users.service';
import {
  CreateUserDTO,
  UpdateUserDTO,
  UsersDTO,
} from '../dto/users.dto';
import { Users } from '../entity/user.entity';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAllUsers() {
    const usuario = await this.usersService.findAllUsers();

    if (usuario.length == 0) throw new NotFoundException('Não há cadastros');

    return usuario;
  }

  @Get('getUserId/:id')
  async findUserId(@Param('id') id: string): Promise<Users> {
    return await this.usersService.findUserId(id);
  }

  @Post()
  async createUsers(@Body() userDTO: CreateUserDTO) {
    console.log('DTO recebido:', userDTO);
    return await this.usersService.createUsers(userDTO);
  }

  @Put('edit/:id')
  async editUser(
    @Param('id') id: string,
    @Body() body: UpdateUserDTO,
  ): Promise<UsersDTO> {
    return await this.usersService.updateUser(id, body);
  }

  @Delete('delete/user/:id')
  async deletePost(@Param('id') id: string): Promise<{ message: string }> {
    await this.usersService.deleteUser(id);
    return { message: `Usuário ${id} deletado com sucesso` };
  }
}
