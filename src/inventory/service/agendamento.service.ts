import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from 'typeorm';
import { Agendamento } from "../entity/agendamento.entity";
import { Users } from "../entity/user.entity";
import { Cliente } from "../entity/cliente.entity";
import { AgendamentoDTO, CreateAgendamentoDTO } from "../dto/agendamento.dto";

@Injectable()
export class AgendamentoService {
    constructor(
        @InjectRepository(Agendamento)
        private readonly agendamentoRepository: Repository<Agendamento>,

        @InjectRepository(Users)
        private readonly usersRepository: Repository<Users>,

        @InjectRepository(Cliente)
        private readonly clienteRepository: Repository<Cliente>,
    ){}

    async createAgendamento(agendamento: CreateAgendamentoDTO): Promise<AgendamentoDTO> {
        const barbeiro = await this.usersRepository.findOneBy({
            id: agendamento.id
        });
        if(!barbeiro) throw new NotFoundException('Usuario não encontrado');

        const cliente = await this.clienteRepository.findOneBy({
            id: agendamento.id
        });
        if (!cliente) throw new NotFoundException('Cliente não encontrado');

        const createAgendamento = await this.agendamentoRepository.create({
            barbeiro: barbeiro,
            cliente: cliente,
            agendamento: agendamento.dataAgendada
        });

        return await this.agendamentoRepository.save(createAgendamento);
    }
}