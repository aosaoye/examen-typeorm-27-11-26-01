import { Module } from '@nestjs/common';
import { AulaService } from './aula.service';
import { AulaController } from './aula.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Aula } from './entities/aula.entity';
import { Incidencia } from 'src/incidencias/entities/incidencia.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Aula, Incidencia])],
  controllers: [AulaController],
  providers: [AulaService],
})
export class AulaModule {}
