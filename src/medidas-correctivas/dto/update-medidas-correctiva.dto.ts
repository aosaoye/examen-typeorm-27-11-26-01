import { PartialType } from '@nestjs/mapped-types';
import { CreateMedidasCorrectivaDto } from './create-medidas-correctiva.dto';

export class UpdateMedidasCorrectivaDto extends PartialType(CreateMedidasCorrectivaDto) {}
