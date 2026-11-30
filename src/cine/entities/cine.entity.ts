import { Proyeccion } from "src/proyeccion/entities/proyeccion.entity";
import { Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "CINE" })
export class Cine {
  @PrimaryGeneratedColumn({ name: "ID" })
  id!: number;

  @Column({ name: "NOMBRE", type: "varchar", length: 120 })
  nombre!: string;

  @OneToMany(() => Proyeccion, (proyeccion) => proyeccion.cine)

  proyecciones!: Proyeccion[];
}