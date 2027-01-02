import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agendamento } from '../entity/agendamento.entity';
import { Users } from '../entity/user.entity';
import { Cliente } from '../entity/cliente.entity';
import {
  AgendamentoResponseDTO,
  CreateAgendamentoDTO,
  UpdateAgendamentoDTO,
} from '../dto/agendamento.dto';
import { Barbearia } from '../entity/barbearia.entity';

@Injectable()
export class AgendamentoService {
  constructor(
    @InjectRepository(Agendamento)
    private readonly agendamentoRepository: Repository<Agendamento>,

    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(Barbearia)
    private readonly barbeariaRepository: Repository<Barbearia>,
  ) {}

  private toResponse(entity: Agendamento): AgendamentoResponseDTO {
    return {
      id: entity.id,
      barbeiroId: entity.barbeiroId,
      clienteId: entity.clientId,
      barbeariaId: entity.barbeariaId,
      dataAgendada: entity.dataAgendada,
    };
  }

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

  private async ensureCliente(clienteId: string): Promise<Cliente> {
    const cliente = await this.clienteRepository.findOneBy({
      id: clienteId,
    });
    if (!cliente) {
      throw new NotFoundException('Cliente não encontrado');
    }

    return cliente;
  }

  private async ensureBarbearia(barbeariaId: string): Promise<Barbearia> {
    const barbearia = await this.barbeariaRepository.findOneBy({
      id: barbeariaId,
    });
    if (!barbearia) {
      throw new NotFoundException('Barbearia não encontrado');
    }

    return barbearia;
  }

  private async ensureAgendamento(agendamentoId: string): Promise<Agendamento> {
    const agendamento = await this.agendamentoRepository.findOneBy({
      id: agendamentoId,
    });
    if (!agendamento) {
      throw new NotFoundException('Agendamento não encontrado');
    }

    return agendamento;
  }

  async createAgendamento(
    agendamento: CreateAgendamentoDTO,
  ): Promise<AgendamentoResponseDTO> {
    const barbeiro = await this.ensureAdmin(agendamento.barbeiroId);
    const cliente = await this.ensureCliente(agendamento.clienteId);
    const barbearia = await this.ensureBarbearia(agendamento.barbeariaId);

    const novoAgendamento = this.agendamentoRepository.create({
      barbeiro,
      cliente,
      barbearia,
      dataAgendada: agendamento.dataAgendada,
    });

    const salvo = await this.agendamentoRepository.save(novoAgendamento);
    return this.toResponse(salvo);
  }

  async findByAgendamentosId(id: string): Promise<Agendamento> {
    const agendamento = await this.ensureAgendamento(id);
    await this.ensureAdmin(agendamento.barbeiroId);

    return agendamento;
  }

  async updateAgendamento(
    id: string,
    data: UpdateAgendamentoDTO,
  ): Promise<Agendamento> {
    const agendamento = await this.ensureAgendamento(id);
    await this.ensureAdmin(agendamento.barbeiroId);

    Object.assign(agendamento, data);

    return await this.agendamentoRepository.save(agendamento);
  }

  async deleteAgendamento(id: string): Promise<void> {
    const agendamento = await this.ensureAgendamento(id);
    await this.ensureAdmin(agendamento.barbeiroId);
    await this.barbeariaRepository.delete(id);
  }
}
