import { isPhone } from 'brazilian-values';
import { createZodDto } from 'nestjs-zod';
import * as z from 'zod';

export const userSchema = z.object({
  id: z.uuid(),
  name: z.string().min(2, { message: 'Nome deve ter pelo menos 2 caracteres' }),
  email: z.email({ message: 'E-mail inválido' }),
  password: z.string().refine(
    (val) => {
      const regexSenhaForte =
        /^(?=.*\p{Lu})(?=.*\p{Ll})(?=.*\d)(?=.*[^\w\s]).{8,}$/u;

      return regexSenhaForte.test(val);
    },
    {
      message:
        'A Senha precisa ter no mínimo 8 caracteres, uma letra maiúscula, numeros e pelo menos 1 caractere especial',
    },
  ),
  phone: z
    .string()
    .length(11, { message: 'Telefone deve ter 11 dígitos' })
    .refine((val) => isPhone(val), {
      message: 'Digite um número de celular válido',
    }),
    role: z.literal(["ADMIN", "CLIENT", "BARBER"])
});

export const createUserSchema = userSchema.omit({ id: true });
export const updateUserSchema = createUserSchema.partial();
export const userResponseSchema = userSchema.omit({ password: true });

export class UserResponseDTO extends createZodDto(userResponseSchema) {}
export class UsersDTO extends createZodDto(userSchema) {}
export class CreateUserDTO extends createZodDto(createUserSchema) {}
export class UpdateUserDTO extends createZodDto(updateUserSchema) {}