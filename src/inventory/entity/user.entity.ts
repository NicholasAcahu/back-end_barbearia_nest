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

@Entity({ name: 'users' })
export class Users {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @OneToMany(() => Cliente, (cliente) => cliente.barbeiro)
  cliente!: Cliente[];

  @OneToMany(() => Agendamento, (agendamento) => agendamento.barbeiro)
  agendamento!: Agendamento[];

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
