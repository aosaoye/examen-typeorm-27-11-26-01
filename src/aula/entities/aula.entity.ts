import { Incidencia } from "src/incidencias/entities/incidencia.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({
    name:"Aula"
})
export class Aula {
    @PrimaryGeneratedColumn({ name: "id" }) id: number;
    @Column({ name:"nombre", type:"varchar", length: 60}) nombre: string;
    @Column({ name: "capacidad", type:"numeric"}) capacidad: number;
    @OneToMany( () => Incidencia, incidencia => incidencia.aula ) incidencias: Incidencia[]
}
