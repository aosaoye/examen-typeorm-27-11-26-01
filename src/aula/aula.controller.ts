import { Controller, Get, Post, Body, Patch, Param, Delete, ParseIntPipe } from '@nestjs/common';
import { AulaService } from './aula.service';
import { CreateAulaDto } from './dto/create-aula.dto';
import { UpdateAulaDto } from './dto/update-aula.dto';
import { CreateIncidenciaDto } from 'src/incidencias/dto/create-incidencia.dto';

@Controller('aula')
export class AulaController {
  constructor(private readonly aulaService: AulaService) {}


  @Post()
  create(@Body() createAulaDto: CreateAulaDto) {
    return this.aulaService.create(createAulaDto);
  }

  @Post(":id/incidencias")
  createWithIncidencia(@Body() createIncidencia: CreateIncidenciaDto,  @Param("id", ParseIntPipe) id: number) {
    return this.aulaService.createWithIncidencia(createIncidencia, id);
  }

  @Get()
  findAll() {
    return this.aulaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.aulaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAulaDto: UpdateAulaDto) {
    return this.aulaService.update(+id, updateAulaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.aulaService.remove(+id);
  }
}
