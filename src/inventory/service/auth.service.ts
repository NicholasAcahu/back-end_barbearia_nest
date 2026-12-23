import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UsersService } from './users.service';
import { AuthResponseDTO } from '../dto/auth.dto';

@Injectable()
export class AuthService {
  constructor(
    private readonly usersService: UsersService,
    private readonly jwtService: JwtService,
  ) {}

  async signIn(email: string, pass: string): Promise<AuthResponseDTO> {
    const user = await this.usersService.findByEmail(email);

    const isMatch = await bcrypt.compare(pass, user?.password ?? '');
    if (!user || !isMatch) {
      throw new UnauthorizedException('Credenciais inválidas');
    }

    // Padronizado: 'sub' = ID do usuário, 'email' = e-mail
    const payload = { sub: user.id, email: user.email };

    const access_token = await this.jwtService.signAsync(payload, {
      secret: process.env.KEY_CRIP,
    });

    return {
      access_token,
      user: this.usersService.toResponse(user), // ou o mesmo helper de saída
    };
  }
}