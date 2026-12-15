import { isPhone } from "brazilian-values";
import { createZodDto } from "nestjs-zod";
import * as z from "zod"

export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string().min(2, { message: "Nome deve ter pelo menos 2 caracteres" }),
  email: z.string().email({ message: "E-mail inválido" }),
  password: z.string().min(8, { message: "Senha deve ter pelo menos 8 caracteres" }),
  tell: z
    .string()
    .length(11, { message: "Telefone deve ter 11 dígitos" })
    .refine((val) => isPhone(val), {
      message: "Digite um número de celular válido",
    }),
});

export const createUserSchema = userSchema.omit({ id: true });
export const updateUserSchema = createUserSchema.partial();

export class UsersDTO extends createZodDto(userSchema){};
export class CreateUserDTO extends createZodDto(createUserSchema) {}
export class UpdateUserDTO extends createZodDto(updateUserSchema) {}