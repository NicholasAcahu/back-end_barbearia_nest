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

@Entity()
export class Barbearia {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ type: 'uuid' })
  admId!: string;

  @ManyToOne(() => Users, (user) => user.barbearia, {
    createForeignKeyConstraints: true,
  })
  @JoinColumn({ name: 'admId' })
  user!: Users;
  
  @OneToMany(() => Agendamento, (agendamento) => agendamento.dataAgendada)
  agendamento!: Agendamento[];

  @Column({ name: 'nomeBarbearia' })
  nomeBarbearia!: string;
}
