import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProduccionService } from './produccion.service';
import { ProduccionController } from './produccion.controller';
import { ProduccionLeche } from './produccion.entity';
import { Lactancia } from './lactancia.entity'; // <-- IMPORTANTE: Nueva entidad

@Module({
  imports: [
    TypeOrmModule.forFeature([ProduccionLeche, Lactancia]) // <-- IMPORTANTE: Agregar aquí
  ],
  providers: [ProduccionService],
  controllers: [ProduccionController],
  exports: [ProduccionService],
})
export class ProduccionModule {}