import { Module } from '@nestjs/common';
import { UsersController } from './inventory/controller/users.controller';
import { UsersService } from './inventory/service/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './inventory/entity/user.entity';
import { Cliente } from './inventory/entity/cliente.entity';
import { ClienteController } from './inventory/controller/cliente.controller';
import { ClienteService } from './inventory/service/cliente.service';

@Module({
  imports: [TypeOrmModule.forFeature([Users, Cliente])],
  controllers: [UsersController, ClienteController],
  providers: [UsersService, ClienteService],
})
export class AuthModule { }
