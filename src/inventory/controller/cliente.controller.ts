import {
  Body,
  Controller,
  Delete,
  Get,
  NotFoundException,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
} from '@nestjs/common';
import { ClienteService } from '../service/cliente.service';
import { Cliente } from '../entity/cliente.entity';
import {
  ClienteDTO,
  CreateClienteDTO,
  UpdateClienteDTO,
} from '../dto/cliente.dto';

@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @Get()
  async findAllCliente() {
    const cliente = await this.clienteService.findAllClientes();

    if (cliente.length == 0) throw new NotFoundException('Não há cadastros');

    return cliente;
  }

  @Get('getClienteId/:id')
  async findClienteId(@Param('id', ParseUUIDPipe) id: string): Promise<Cliente> {
    return await this.clienteService.findClienteId(id);
  }

  @Post()
  async createCliente(@Body() clienteDTO: CreateClienteDTO) {
    console.log('DTO recebifo', clienteDTO);
    return await this.clienteService.createCliente(clienteDTO);
  }

  @Put('edit/:id')
  async updateCliente(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateClienteDTO,
  ): Promise<ClienteDTO> {
    return await this.clienteService.updateCliente(id, body);
  }

  @Delete('delete/:id')
  async deleteCliente(@Param('id', ParseUUIDPipe) id: string): Promise<{ message: string }> {
    await this.clienteService.deleteCliente(id);
    return { message: `Usuario "${id}" deletado com sucesso ` };
  }
}
