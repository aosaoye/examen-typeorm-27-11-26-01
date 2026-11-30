import { Injectable } from '@nestjs/common';
import { CreateMedidasCorrectivaDto } from './dto/create-medidas-correctiva.dto';
import { UpdateMedidasCorrectivaDto } from './dto/update-medidas-correctiva.dto';

@Injectable()
export class MedidasCorrectivasService {
  create(createMedidasCorrectivaDto: CreateMedidasCorrectivaDto) {
    return 'This action adds a new medidasCorrectiva';
  }

  findAll() {
    return `This action returns all medidasCorrectivas`;
  }

  findOne(id: number) {
    return `This action returns a #${id} medidasCorrectiva`;
  }

  update(id: number, updateMedidasCorrectivaDto: UpdateMedidasCorrectivaDto) {
    return `This action updates a #${id} medidasCorrectiva`;
  }

  remove(id: number) {
    return `This action removes a #${id} medidasCorrectiva`;
  }
}
