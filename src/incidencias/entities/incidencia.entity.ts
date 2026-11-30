import { Aula } from "src/aula/entities/aula.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";


@Entity({
    name:"Incidencia"
})
export class Incidencia {
    @PrimaryGeneratedColumn({ name: "id" }) id: number;
    @Column({ name:"descripcion", type:"varchar"}) nombre: string;
    @Column({ name: "prioridad", type:"numeric"}) prioridad: number;
    @ManyToOne(() => 
    Aula, aula => aula.id, {
        nullable: false
    })
    @JoinColumn({ name: "aula" })
    aula: Aula;
}
