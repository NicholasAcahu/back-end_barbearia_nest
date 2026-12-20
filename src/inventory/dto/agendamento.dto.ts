import { createZodDto } from 'nestjs-zod';
import * as z from 'zod';

const dataAgendadaSchema = z.iso.datetime().refine(
  (val: string) => {
    const hoje = new Date();
    hoje.setHours(0, 0, 0, 0);

    const dataVerificada = new Date(val);
    dataVerificada.setHours(0, 0, 0, 0);

    return dataVerificada >= hoje;
  },
  { message: 'a data tem que ser hoje ou posteriormente' },
);

export const agendamentoSchema = z.object({
  id: z.string().uuid(),
  barbeiroId: z.string().uuid(),
  clienteId: z.string().uuid(),
  dataAgendada: dataAgendadaSchema,
});

export const createAgendamentoSchema = agendamentoSchema.omit({ id: true });
export const updateAgendamentoSchema = createAgendamentoSchema.partial();
export const agendamentoResponseSchema = agendamentoSchema;

export class AgendamentoDTO extends createZodDto(agendamentoSchema) {}
export class CreateAgendamentoDTO extends createZodDto(createAgendamentoSchema) {}
export class UpdateAgendamentoDTO extends createZodDto(updateAgendamentoSchema) {}
export class AgendamentoResponseDTO extends createZodDto(agendamentoResponseSchema) {}