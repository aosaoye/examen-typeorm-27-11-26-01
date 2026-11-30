import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateAulaDto } from './dto/create-aula.dto';
import { UpdateAulaDto } from './dto/update-aula.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Aula } from './entities/aula.entity';
import { Repository } from 'typeorm';
import { CreateIncidenciaDto } from 'src/incidencias/dto/create-incidencia.dto';
import { Incidencia } from 'src/incidencias/entities/incidencia.entity';

@Injectable()
export class AulaService {

  constructor(@InjectRepository(Aula)
  private readonly aulaRepository: Repository<Aula>,
  @InjectRepository(Incidencia)
  private readonly incidenciaRepository: Repository<Incidencia>) {}


  create(createAulaDto: CreateAulaDto) {
    return this.aulaRepository.save(createAulaDto)
  }

  async createWithIncidencia(createIncidenciaDto: CreateIncidenciaDto, id: number) {
    
    this.incidenciaRepository.save(createIncidenciaDto)
  }

  findAll() {
    return this.aulaRepository.find()
  }

  findOne(id: number) {
    const existeAula = this.aulaRepository.findOneBy({ id })

    if(!existeAula) {
      throw new NotFoundException(`El aula con ID ${id} no existe`)
    }

    return this.aulaRepository.createQueryBuilder("registro")
    .innerJoinAndSelect("registro.incidencias","aula")
    .where("aula.id =: id", {
      id
    })
    .orderBy("registro.id","ASC")
    .getMany()
  }

  update(id: number, updateAulaDto: UpdateAulaDto) {
    return `This action updates a #${id} aula`;
  }

  async remove(id: number) {
    const existeAula = this.aulaRepository.findOneBy({ id })

    if(!existeAula) {
      throw new NotFoundException(`El aula con ID ${id} no existe`)
    }

    await this.aulaRepository.delete({ id })
  }
}
