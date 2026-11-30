import { Injectable } from '@nestjs/common';
import { Proyeccion } from './entities/proyeccion.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class ProyeccionService {
    constructor(
        @InjectRepository(Proyeccion)
        private readonly proyeccionRepository: Repository<Proyeccion>,


    ) {}

     findAll() {
    return this.proyeccionRepository
      .createQueryBuilder("registro")
      .innerJoinAndSelect("registro.cine", "principal")
      .orderBy("registro.id", "ASC")
      .getMany();
  }

}
