import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  OneToMany,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Users } from './user.entity';
import { Agendamento } from './agendamento.entity';

@Entity({ name: 'cliente' })
export class Cliente {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  barbeiroId!: string;

  @ManyToOne(() => Users, (user) => user.cliente, {
    createForeignKeyConstraints: true,
  })
  @JoinColumn({ name: 'barbeiroId' })
  barbeiro!: Users;

  @Column({ name: 'nome', nullable: false })
  nome!: string;

  @Column({ name: 'documento', unique: true })
  documento!: string;

  @OneToMany(() => Agendamento,(agendamento) => agendamento.clientId)
  agendamento!: Agendamento[]

}
