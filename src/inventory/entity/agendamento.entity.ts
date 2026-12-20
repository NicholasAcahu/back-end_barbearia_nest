import { agendamentoSchema } from './../dto/agendamento.dto';
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { Users } from "./user.entity";
import { Cliente } from "./cliente.entity";

@Entity({ name: 'agendamento'  })
export class Agendamento {
    @PrimaryGeneratedColumn('uuid')
    id!: string;

    @Column({ name: 'agendamento', nullable: false})
    agendamento!: string;

    @Column({ type: 'uuid'})
    barbeiroId!: string;

    @ManyToOne(() => Users, (user) => user.agendamento, {
        createForeignKeyConstraints: true,
    })
    @JoinColumn({ name: 'barbeiroId'})
    barbeiro!:  Users;

    @Column({type: 'uuid'})
    clientId!: string;

    @ManyToOne(() => Cliente, (cliente) => cliente.agendamento,{
        createForeignKeyConstraints: true,
    })
    @JoinColumn({name: 'clientId'})
    agendamentoId!: string;

}