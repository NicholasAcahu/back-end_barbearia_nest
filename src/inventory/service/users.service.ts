import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../entity/user.entity';
import {
  CreateUserDTO,
  UpdateUserDTO,
  UserResponseDTO,
  userResponseSchema,
} from '../dto/users.dto';
import { Cliente } from '../entity/cliente.entity';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  public toResponse(user: Users): UserResponseDTO {
    return userResponseSchema.parse({
      id: user.id,
      name: user.name,
      email: user.email,
      phone: user.phone,
      role: user.role,
    });
  }

  async findByEmail(email: string) {
    return this.usersRepository.findOne({
      where: { email },
    });
  }

  async findAllUsers(): Promise<UserResponseDTO[]> {
    const users = await this.usersRepository.find();
    return users.map((user) => this.toResponse(user));
  }

  async findUserId(id: string): Promise<UserResponseDTO> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuario com ID: ${id} Não existe`);
    }
    return this.toResponse(user);
  }

  async findClientesByUserId(id: string): Promise<Cliente[]> {
    const userExists = await this.usersRepository.exists({ where: { id } });
    if (!userExists) {
      throw new NotFoundException('Usuário não encontrado');
    }

    const clientes = await this.clienteRepository.find({
      where: { barbeiroId: id },
      order: { nome: 'ASC' },
    });

    if (clientes.length === 0) {
      throw new NotFoundException('Não há clientes cadastrados nesse ID');
    }

    return clientes;
  }

  async createUsers(user: CreateUserDTO): Promise<UserResponseDTO> {
    const { password, ...rest } = user;
    const salt = await bcrypt.genSalt();
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = this.usersRepository.create({
      ...rest,
      password: hashedPassword,
    });

    const savedUser = await this.usersRepository.save(newUser);
    return this.toResponse(savedUser);
  }

  async updateUser(id: string, data: UpdateUserDTO): Promise<UserResponseDTO> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('Usuário Não Encontrado');

    Object.assign(user, data);

    const updatedUser = await this.usersRepository.save(user);
    return this.toResponse(updatedUser);
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    await this.usersRepository.delete(id);
  }
}
