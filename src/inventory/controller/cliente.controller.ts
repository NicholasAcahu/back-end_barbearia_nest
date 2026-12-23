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
  UseGuards,
} from '@nestjs/common';
import { ClienteService } from '../service/cliente.service';
import { Cliente } from '../entity/cliente.entity';
import {
  ClienteDTO,
  CreateClienteDTO,
  UpdateClienteDTO,
} from '../dto/cliente.dto';
import { JwtAuthGuard } from '../jwt/jwt-auth.guard';

@Controller('cliente')
export class ClienteController {
  constructor(private readonly clienteService: ClienteService) {}

  @UseGuards(JwtAuthGuard)
  @Get()
  async findAllCliente() {
    const cliente = await this.clienteService.findAllClientes();

    if (cliente.length == 0) throw new NotFoundException('Não há cadastros');

    return cliente;
  }

  @UseGuards(JwtAuthGuard)
  @Get('getClienteId/:id')
  async findClienteId(@Param('id', ParseUUIDPipe) id: string): Promise<Cliente> {
    return await this.clienteService.findClienteId(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post()
  async createCliente(@Body() clienteDTO: CreateClienteDTO) {
    console.log('DTO recebido', clienteDTO);
    return await this.clienteService.createCliente(clienteDTO);
  }

  @UseGuards(JwtAuthGuard)
  @Put('edit/:id')
  async updateCliente(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateClienteDTO,
  ): Promise<ClienteDTO> {
    return await this.clienteService.updateCliente(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('delete/:id')
  async deleteCliente(@Param('id', ParseUUIDPipe) id: string): Promise<{ message: string }> {
    await this.clienteService.deleteCliente(id);
    return { message: `Usuario "${id}" deletado com sucesso ` };
  }
}
