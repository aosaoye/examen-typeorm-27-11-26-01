import { Module } from '@nestjs/common';
import { MedidasCorrectivasService } from './medidas-correctivas.service';
import { MedidasCorrectivasController } from './medidas-correctivas.controller';

@Module({
  controllers: [MedidasCorrectivasController],
  providers: [MedidasCorrectivasService],
})
export class MedidasCorrectivasModule {}
