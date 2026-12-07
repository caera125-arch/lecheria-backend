import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ProduccionService } from './produccion.service';
import { ProduccionController } from './produccion.controller';
import { ProduccionLeche } from './produccion.entity';

@Module({
  imports: [TypeOrmModule.forFeature([ProduccionLeche])],
  providers: [ProduccionService],
  controllers: [ProduccionController],
  exports: [ProduccionService],
})
export class ProduccionModule {}