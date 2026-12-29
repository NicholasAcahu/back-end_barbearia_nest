import { createZodDto } from "nestjs-zod";
import * as z from "zod"

export const barbeariaSchema = z.object({
    id: z.uuid(),
    admId: z.uuid(),
    nomeBarbearia: z.string().min(3, "Digite um nome válido"),
})

export const createBarbeariaSchema = barbeariaSchema.omit({ id: true });
export const updateBarbeariaSchema = barbeariaSchema.partial();

export class BarbeariaDTO extends createZodDto(barbeariaSchema){};
export class CreateBarbeariaDTO extends createZodDto(createBarbeariaSchema) {};
export class UpdateBarbeariaDTO extends createZodDto(updateBarbeariaSchema) {};