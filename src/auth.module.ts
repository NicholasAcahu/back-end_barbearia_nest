import { Module } from '@nestjs/common';
import { UsersController } from './inventory/controller/users.controller';
import { UsersService } from './inventory/service/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './inventory/entity/user.entity';
import { Cliente } from './inventory/entity/cliente.entity';
import { ClienteController } from './inventory/controller/cliente.controller';
import { ClienteService } from './inventory/service/cliente.service';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from "./inventory/jwt/jwt.strategy"
import { AuthController } from './inventory/controller/auth.controller';
import { AuthService } from './inventory/service/auth.service';
import { BarbeariaController } from './inventory/controller/barbearia.controller';
import { BarbeariaService } from './inventory/service/barbearia.service';
import { Barbearia } from './inventory/entity/barbearia.entity';
import { AgendamentoController } from './inventory/controller/agendamento.controller';
import { Agendamento } from './inventory/entity/agendamento.entity';
import { AgendamentoService } from './inventory/service/agendamento.service';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.KEY_CRIP,
      signOptions: { expiresIn: '1d' },
    }),
    JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: async (config: ConfigService) => ({
        secret: config.get<string>("KEY_CRIP"),
        signOptions: {expiresIn: '1d'},
      }),
    }),
    TypeOrmModule.forFeature([Users, Cliente, Barbearia, Agendamento]),
  ],
  controllers: [UsersController, ClienteController, AuthController, BarbeariaController, AgendamentoController],
  providers: [UsersService, ClienteService, AuthService, BarbeariaService, AgendamentoService, JwtStrategy],
  exports: [UsersService]
})
export class AuthModule {}
