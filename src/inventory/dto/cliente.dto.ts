import { isCPF } from 'brazilian-values';
import { createZodDto } from 'nestjs-zod';
import * as z from 'zod';
export const clienteSchema = z.object({
  id: z.string().uuid(),
  barbeiroId: z.string().uuid(),
  nome: z
    .string()
    .min(2, { message: 'Nome deve conter pelo menos 2 caracteres' }),
  documento: z.string().refine(
    (val) => {
      //A verificação só é feita quando os caracteres do documento for maior do que 11
      //sendo maior que 11 possivelmente é CPF e passa por validação,
      //caso contrário, é RG

      // const document: string = val!

      // if(document.length >= 11) return isCPF(document)

      // return true

      return true;
    },
    { message: 'Digite um documento válido' },
  ),
});

export const createClienteSchema = clienteSchema.omit({ id: true });
export const updateClienteSchema = clienteSchema.partial();

export class ClienteDTO extends createZodDto(clienteSchema) {}
export class CreateClienteDTO extends createZodDto(createClienteSchema) {}
export class UpdateClienteDTO extends createZodDto(updateClienteSchema) {}
