import { Module } from '@nestjs/common';
import { ProyeccionService } from './proyeccion.service';
import { ProyeccionController } from './proyeccion.controller';
import { Cine } from 'src/cine/entities/cine.entity';
import { Proyeccion } from './entities/proyeccion.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  imports: [TypeOrmModule.forFeature([Cine, Proyeccion])],
  providers: [ProyeccionService],
  controllers: [ProyeccionController]
})
export class ProyeccionModule {}
