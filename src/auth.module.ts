import { Module } from '@nestjs/common';
import { UsersController } from './inventory/controller/users.controller';
import { UsersService } from './inventory/service/users.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './inventory/entity/user.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Users])],
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
