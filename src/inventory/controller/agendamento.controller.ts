import { JwtAuthGuard } from '../jwt/jwt-auth.guard';
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
  Put,
  UseGuards,
} from '@nestjs/common';
import { AgendamentoService } from '../service/agendamento.service';
import {
  CreateAgendamentoDTO,
  UpdateAgendamentoDTO,
} from '../dto/agendamento.dto';
import { Agendamento } from '../entity/agendamento.entity';

@Controller('agendamento')
export class AgendamentoController {
  constructor(private readonly agendamentoService: AgendamentoService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  async createAgendamento(@Body() agendamentoDTO: CreateAgendamentoDTO) {
    return await this.agendamentoService.createAgendamento(agendamentoDTO);
  }

  @UseGuards(JwtAuthGuard)
  @Get('getAgendamentoId/:id')
  async findAgendamentoId(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<Agendamento> {
    return await this.agendamentoService.findByAgendamentosId(id);
  }

  @UseGuards(JwtAuthGuard)
  @Put('edit/:id')
  async updateAgendamentoId(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() body: UpdateAgendamentoDTO,
  ): Promise<UpdateAgendamentoDTO> {
    return await this.agendamentoService.updateAgendamento(id, body);
  }

  @UseGuards(JwtAuthGuard)
  @Delete('delete/:id')
  async deleteBarbearia(
    @Param('id', ParseUUIDPipe) id: string,
  ): Promise<{ message: string }> {
    await this.agendamentoService.deleteAgendamento(id);
    return { message: `Agendamento deletada com sucesso` };
  }
}
