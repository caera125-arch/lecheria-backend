import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReproduccionService } from './reproduccion.service';
import { ReproduccionController } from './reproduccion.controller';
import { EventoReproductivo } from './evento-reproductivo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EventoReproductivo])],
  providers: [ReproduccionService],
  controllers: [ReproduccionController],
  exports: [ReproduccionService],
})
export class ReproduccionModule {}