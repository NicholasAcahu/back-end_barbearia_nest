import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Users } from '../entity/user.entity';
import { Barbearia } from '../entity/barbearia.entity';
import {
  BarbeariaDTO,
  CreateBarbeariaDTO,
  UpdateBarbeariaDTO,
} from '../dto/barbearia.dto';
import { UsersService } from './users.service';

@Injectable()
export class BarbeariaService {
  constructor(
    @InjectRepository(Barbearia)
    private readonly barbeariaRepository: Repository<Barbearia>,

    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,

    private readonly userService: UsersService,
  ) {}

  private async ensureAdmin(admId: string): Promise<Users> {
    const user = await this.usersRepository.findOne({
      where: { id: admId },
      select: ['id', 'role', 'name', 'email', 'phone'],
    });

    if (!user) throw new NotFoundException('Usuário não encontrado');
    if (user.role !== 'ADMIN') {
      throw new ForbiddenException('Acesso restrito a administradores');
    }

    return user;
  }

  private async findBarbeariaOrFail(id: string): Promise<Barbearia> {
    const barbearia = await this.barbeariaRepository.findOneBy({ id });
    if (!barbearia) throw new NotFoundException('Barbearia não encontrada');
    return barbearia;
  }

  async createBarbearia(barbearia: CreateBarbeariaDTO): Promise<Barbearia> {
    const admin = await this.ensureAdmin(barbearia.admId);

    const createBarbearia = this.barbeariaRepository.create({
      user: this.userService.toResponse(admin),
      admId: admin.id,
      nomeBarbearia: barbearia.nomeBarbearia,
    });

    return await this.barbeariaRepository.save(createBarbearia);
  }

  async findByBarbeariaId(id: string): Promise<Barbearia> {
    const barbearia = await this.findBarbeariaOrFail(id);
    await this.ensureAdmin(barbearia.admId);
    return barbearia;
  }

  async updateBarbearia(id: string, data: UpdateBarbeariaDTO): Promise<Barbearia> {
    const barbearia = await this.findBarbeariaOrFail(id);
    await this.ensureAdmin(barbearia.admId);

    Object.assign(barbearia, data);

    return await this.barbeariaRepository.save(barbearia);
  }

  async deleteBarbearia(id: string): Promise<void> {
    const barbearia = await this.findBarbeariaOrFail(id);
    await this.ensureAdmin(barbearia.admId);
    await this.barbeariaRepository.delete(id);
  }
}
