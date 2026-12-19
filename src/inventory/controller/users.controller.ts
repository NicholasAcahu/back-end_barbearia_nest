import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Param,
  Delete,
  NotFoundException,
} from '@nestjs/common';
import { UsersService } from '../service/users.service';
import {
  CreateUserDTO,
  UpdateUserDTO,
  UserResponseDTO,
} from '../dto/users.dto';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  async findAllUsers(): Promise<UserResponseDTO[]> {
    const usuarios = await this.usersService.findAllUsers();

    if (usuarios.length === 0) {
      throw new NotFoundException('Não há cadastros');
    }

    return usuarios;
  }

  @Get('getUserId/:id')
  async findUserId(@Param('id') id: string): Promise<UserResponseDTO> {
    return await this.usersService.findUserId(id);
  }

  @Post()
  async createUsers(@Body() userDTO: CreateUserDTO): Promise<UserResponseDTO> {
    return await this.usersService.createUsers(userDTO);
  }

  @Put('edit/:id')
  async editUser(
    @Param('id') id: string,
    @Body() body: UpdateUserDTO,
  ): Promise<UserResponseDTO> {
    return await this.usersService.updateUser(id, body);
  }

  @Delete('delete/user/:id')
  async deletePost(@Param('id') id: string): Promise<{ message: string }> {
    await this.usersService.deleteUser(id);
    return { message: `Usuário ${id} deletado com sucesso` };
  }
}