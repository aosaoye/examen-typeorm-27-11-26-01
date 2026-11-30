import { Controller, Get } from '@nestjs/common';
import { ProyeccionService } from './proyeccion.service';

@Controller('proyeccion')
export class ProyeccionController {
    constructor(private readonly proyeccionService: ProyeccionService) {}

    @Get()
    findAll() {
        return this.proyeccionService.findAll();
    }
}
