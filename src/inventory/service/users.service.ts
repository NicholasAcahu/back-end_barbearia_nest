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

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  private toResponse(user: Users): UserResponseDTO {
    return userResponseSchema.parse({
      id: user.id,
      name: user.name,
      email: user.email,
      tell: user.tell,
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

  async createUsers(user: CreateUserDTO): Promise<UserResponseDTO> {
    const savedUser = await this.usersRepository.save(user);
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