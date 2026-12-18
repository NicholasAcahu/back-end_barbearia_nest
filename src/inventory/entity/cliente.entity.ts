import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm"
import { Users } from "./user.entity";

@Entity({name: "cliente"})
export class Cliente {
    @PrimaryGeneratedColumn("uuid")
    id!: string;

    @Column({type: "uuid"})
    barbeiroId!: string;

    @ManyToOne(() => Users, (user) => user.cliente, {
        createForeignKeyConstraints: true
    })
    @JoinColumn({name: "barbeiroId"})
    barbeiro!: Users;

    @Column({ name: "nome", nullable: false})
    nome!: string;

    @Column({name: "documento", unique: true})
    documento!: string;
}