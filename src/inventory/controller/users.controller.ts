import {
  Body,
  Controller,
  Get,
  Post,
  Put,
  Param,
  Delete,
  NotFoundException,
  ParseUUIDPipe,
  UseGuards,
} from '@nestjs/common';
import { UsersService } from '../service/users.service';
import {
  CreateUserDTO,
  UpdateUserDTO,
  UserResponseDTO,
} from '../dto/users.dto';
import { ClienteDTO } from '../dto/cliente.dto';
import { Cliente } from '../entity/cliente.entity';
import { JwtAuthGuard } from '../jwt/jwt-auth.guard';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAllUsers(): Promise<UserResponseDTO[]> {
    const usuarios = await this.usersService.findAllUsers();

    if (usuarios.length === 0) {
      throw new NotFoundException('Não há cadastros');
    }

    return usuarios;
  }

  @UseGuards(JwtAuthGuard)
  @Get('getUserId/:id')
  async findUserId(@Param('id', ParseUUIDPipe) id: string): Promise<UserResponseDTO> {
    return await this.usersService.findUserId(id);
  }

  @Post()
  async createUsers(@Body() userDTO: CreateUserDTO): Promise<UserResponseDTO> {
    return await this.usersService.createUsers(userDTO);
  }

  @UseGuards(JwtAuthGuard)
  @Put('edit/:id')
  async editUser(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateUserDTO,
  ): Promise<UserResponseDTO> {
    return await this.usersService.updateUser(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('delete/user/:id')
  async deletePost(@Param('id', ParseUUIDPipe) id: string): Promise<{ message: string }> {
    await this.usersService.deleteUser(id);
    return { message: `Usuário ${id} deletado com sucesso` };
  }

  @UseGuards(JwtAuthGuard)
  @Get(':id/clientes')
  async findClientesByUserId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Cliente[]> {
    return this.usersService.findClientesByUserId(id);
  }
}
