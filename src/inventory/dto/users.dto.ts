import { isPhone } from "brazilian-values";
import { createZodDto } from "nestjs-zod";
import * as z from "zod"

export const userSchema = z.object({
  id: z.string().uuid(),
  name: z.string(),
  email: z.string().email(),
  password: z.string().min(8),
  tell: z.string().min(11).max(11).refine((val) => isPhone(val), { error: "Digite um número de celular válido"})
});

export class UsersDTO extends createZodDto(userSchema){}