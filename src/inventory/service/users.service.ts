import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../entity/user.entity';
import { CreateUserDTO, UpdateUserDTO, UsersDTO }  from '../dto/users.dto';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,
  ) {}

  async findAllUsers(): Promise<Users[]> {
    const users = await this.usersRepository.find();
    return users;
  }

  async findUserId(id: string): Promise<Users> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) {
      throw new NotFoundException(`Usuario com ID: ${id} Não existe`);
    }
    return user;
  }

  async createUsers(user: CreateUserDTO): Promise<UsersDTO> {
    const createUsers = await this.usersRepository.save(user);
    return createUsers;
  }

  async updateUser(id: string, data: UpdateUserDTO) {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new Error('Usuário Não Encontrado');

    Object.assign(user, data); //Aqui faz a atualização

    return await this.usersRepository.save(user);
  }

  async deleteUser(id: string): Promise<void> {
    const user = await this.usersRepository.findOneBy({ id });
    if (!user) throw new NotFoundException('Usuário não encontrado');
    await this.usersRepository.delete(id);
  }
}
