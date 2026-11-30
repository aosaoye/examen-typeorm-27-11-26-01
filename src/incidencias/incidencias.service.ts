import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateIncidenciaDto } from './dto/create-incidencia.dto';
import { UpdateIncidenciaDto } from './dto/update-incidencia.dto';
import { Incidencia } from './entities/incidencia.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class IncidenciasService {
  
    constructor(@InjectRepository(Incidencia)
    private readonly incidenciaRepository: Repository<Incidencia>) {}
  
  
    create(createIncidencia: CreateIncidenciaDto) {
      return this.incidenciaRepository.save(createIncidencia)
    }
  
    findAll() {
      return this.incidenciaRepository.find()
    }
  
    findOne(id: number) {
      const existeIncidencia = this.incidenciaRepository.findOneBy({ id })
  
      if(!existeIncidencia) {
        throw new NotFoundException(`El incidencia con ID ${id} no existe`)
      }
  
      return  this.incidenciaRepository.findOneBy({ id })
    }
  
    update(id: number, updateIncidenciaDto: UpdateIncidenciaDto) {
      return this.incidenciaRepository.update(id, updateIncidenciaDto)
    }
  
    async remove(id: number) {
      const existeIncidencia = this.incidenciaRepository.findOneBy({ id })
  
      if(!existeIncidencia) {
        throw new NotFoundException(`El incidencia con ID ${id} no existe`)
      }
  
      await this.incidenciaRepository.delete({ id })
    }
}
