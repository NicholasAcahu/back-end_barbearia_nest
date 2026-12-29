import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Exclude } from 'class-transformer';
import { Cliente } from './cliente.entity';
import { Agendamento } from './agendamento.entity';
import { Barbearia } from './barbearia.entity';

@Entity({ name: 'users' })
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @OneToMany(() => Cliente, (cliente) => cliente.barbeiro)
  cliente!: Cliente[];

  @OneToMany(() => Agendamento, (agendamento) => agendamento.barbeiro)
  agendamento!: Agendamento[];

  @OneToMany(() => Barbearia, (barbearia) => barbearia.user)
  barbearia!: Barbearia[];

  @Column({ name: 'name', nullable: false })
  name!: string;

  @Column({ name: 'email', nullable: false, unique: true })
  email!: string;

  @Exclude({toPlainOnly: true}) //Exclui o campo da senha nas requisições
  @Column({ name: 'password', nullable: false })
  password!: string;

  @Column({ name: 'phone', nullable: false })
  phone!: string;

  @Column({ name: "role", nullable: false})
  role!: string;

  @CreateDateColumn({ name: 'createdAt' })
  createdAt!: string;

  @UpdateDateColumn({ name: 'updatedAt' })
  updatedAt!: string;
}
