import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { MedidasCorrectivasService } from './medidas-correctivas.service';
import { CreateMedidasCorrectivaDto } from './dto/create-medidas-correctiva.dto';
import { UpdateMedidasCorrectivaDto } from './dto/update-medidas-correctiva.dto';

@Controller('medidas-correctivas')
export class MedidasCorrectivasController {
  constructor(private readonly medidasCorrectivasService: MedidasCorrectivasService) {}

  @Post()
  create(@Body() createMedidasCorrectivaDto: CreateMedidasCorrectivaDto) {
    return this.medidasCorrectivasService.create(createMedidasCorrectivaDto);
  }

  @Get()
  findAll() {
    return this.medidasCorrectivasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.medidasCorrectivasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateMedidasCorrectivaDto: UpdateMedidasCorrectivaDto) {
    return this.medidasCorrectivasService.update(+id, updateMedidasCorrectivaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.medidasCorrectivasService.remove(+id);
  }
}
