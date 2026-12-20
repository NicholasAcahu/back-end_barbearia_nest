import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Agendamento } from '../entity/agendamento.entity';
import { Users } from '../entity/user.entity';
import { Cliente } from '../entity/cliente.entity';
import {
  AgendamentoResponseDTO,
  CreateAgendamentoDTO,
} from '../dto/agendamento.dto';

@Injectable()
export class AgendamentoService {
  constructor(
    @InjectRepository(Agendamento)
    private readonly agendamentoRepository: Repository<Agendamento>,

    @InjectRepository(Users)
    private readonly usersRepository: Repository<Users>,

    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,
  ) {}

  private toResponse(entity: Agendamento): AgendamentoResponseDTO {
    return {
      id: entity.id,
      barbeiroId: entity.barbeiro?.id ?? entity.barbeiroId,
      clienteId: entity.cliente?.id ?? entity.clientId,
      dataAgendada: entity.agendamento, // ajuste para entity.dataAgendada se esse for o nome na entity
    };
  }

  async createAgendamento(
    dto: CreateAgendamentoDTO,
  ): Promise<AgendamentoResponseDTO> {
    const barbeiro = await this.usersRepository.findOneBy({
      id: dto.barbeiroId,
    });
    if (!barbeiro) {
      throw new NotFoundException('Barbeiro/usuário não encontrado');
    }

    const cliente = await this.clienteRepository.findOneBy({
      id: dto.clienteId,
    });
    if (!cliente) {
      throw new NotFoundException('Cliente não encontrado');
    }

    const novoAgendamento = this.agendamentoRepository.create({
      barbeiro,
      cliente,
      agendamento: dto.dataAgendada, // ajuste para dataAgendada se esse for o nome na entity
    });

    const salvo = await this.agendamentoRepository.save(novoAgendamento);
    return this.toResponse(salvo);
  }
}