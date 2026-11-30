import { Cine } from "src/cine/entities/cine.entity";
import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";

@Entity({ name: "PROYECCION" })
export class Proyeccion {
  @PrimaryGeneratedColumn({ name: "ID" })
  id!: number;

  @Column({ name: "PELICULA", type: "varchar", length: 120 })
  pelicula!: string;

  @Column({ name: "DURACION_MINUTOS", type: "integer" })
  duracionMinutos!: number;

  @ManyToOne(() => Cine, (cine) => cine.proyecciones, { nullable: false })

  @JoinColumn({ name: "ID_CINE" })

  cine!: Cine;
}