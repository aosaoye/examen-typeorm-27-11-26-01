import { Aula } from "src/aula/entities/aula.entity"

export class CreateIncidenciaDto {
    descripcion: string
    prioridad: number
    aula?: Aula
}
