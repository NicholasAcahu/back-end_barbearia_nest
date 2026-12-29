import {
  Column,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Users } from './user.entity';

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

  @Column({ name: 'nomeBarbearia' })
  nomeBarbearia!: string;
}
