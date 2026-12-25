import {
  ForbiddenException,
  Get,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Cliente } from '../entity/cliente.entity';
import { Repository } from 'typeorm';
import { Users } from '../entity/user.entity';
import {
  ClienteDTO,
  CreateClienteDTO,
  UpdateClienteDTO,
} from '../dto/cliente.dto';
import { UserResponseDTO, userResponseSchema } from '../dto/users.dto';

@Injectable()
export class ClienteService {
  constructor(
    @InjectRepository(Cliente)
    private readonly clienteRepository: Repository<Cliente>,

    @InjectRepository(Users)
    private readonly userRepository: Repository<Users>,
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

  async findAllClientes(): Promise<Cliente[]> {
    const clientes = await this.clienteRepository.find();
    return clientes;
  }

  async findClienteId(id: string): Promise<Cliente> {
    const clienteId = await this.clienteRepository.findOneBy({ id });
    if (!clienteId)
      throw new NotFoundException(`Cliente com ID: ${id} Não Existe`);
    return clienteId;
  }

  async createCliente(cliente: CreateClienteDTO): Promise<ClienteDTO> {
    const barbeiro = await this.userRepository.findOneBy({
      id: cliente.barbeiroId,
    });
    if (!barbeiro) throw new NotFoundException('Usuario não encontrado');

    const role = await this.userRepository.findOne({
      where: { id: cliente.barbeiroId },
      select: ['id', 'role'],
    });

    if (!role || role.role !== 'ADMIN') {
      throw new ForbiddenException('Acesso restrito a administradores');
    }

    const createCliente = await this.clienteRepository.create({
      barbeiro: this.toResponse(barbeiro),
      nome: cliente.nome,
      documento: cliente.documento,
    });

    return await this.clienteRepository.save(createCliente);
  }

  async updateCliente(id: string, data: UpdateClienteDTO) {
    const cliente = await this.clienteRepository.findOneBy({ id });
    if (!cliente) throw new NotFoundException('Cliente não encontrado');

    Object.assign(cliente, data);

    return await this.clienteRepository.save(cliente);
  }

  async deleteCliente(id: string): Promise<void> {
    const cliente = await this.clienteRepository.findOneBy({ id });
    if (!cliente) throw new NotFoundException('Cliente não encontrado');

    await this.clienteRepository.delete(id);
  }
}
