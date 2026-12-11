import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalesService } from './animales.service';
import { AnimalesController } from './animales.controller';
import { Animal } from './animal.entity';
import { Lactancia } from '../produccion/lactancia.entity'; // <-- IMPORTANTE
import { ProduccionLeche } from '../produccion/produccion.entity'; // <-- IMPORTANTE

@Module({
  imports: [
    TypeOrmModule.forFeature([Animal, Lactancia, ProduccionLeche]) // <-- IMPORTANTE: Agregar aquí
  ],
  providers: [AnimalesService],
  controllers: [AnimalesController],
  exports: [AnimalesService],
})
export class AnimalesModule {}