import { createZodDto } from 'nestjs-zod';
import * as z from 'zod';
import { userResponseSchema } from './users.dto';

export const loginSchema = z.object({
  email: z.string().email({ message: 'E-mail inválido' }),
  password: z.string().min(1, { message: 'Senha é obrigatória' }),
});

export const authResponseSchema = z.object({
  access_token: z.string(),
  user: userResponseSchema,
});

export class LoginDTO extends createZodDto(loginSchema) {}
export class AuthResponseDTO extends createZodDto(authResponseSchema) {}