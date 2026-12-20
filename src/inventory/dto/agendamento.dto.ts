
import { createZodDto } from 'nestjs-zod';
import * as z from 'zod';

export const agendamentoSchema = z.object({
  id: z.string().uuid(),
  dataAgendada: z.iso.datetime().refine((val: string) => {
    const hoje = new Date();

    hoje.setHours(0, 0, 0, 0);

    const dataVerificada = new Date(val);
    dataVerificada.setHours(0, 0, 0, 0);

    return dataVerificada >= hoje;
  }, { message: "a data tem que ser hoje ou posteriormente"}),  
});

export const createAgendamentoSchema = agendamentoSchema.omit({ id: true });
export const updateAgendamentoSchema = agendamentoSchema.partial();

export class AgendamentoDTO extends createZodDto(agendamentoSchema) {}
export class CreateAgendamentoDTO extends createZodDto(agendamentoSchema) {}
export class UpdateAgendamentoDTO extends createZodDto(agendamentoSchema) {}