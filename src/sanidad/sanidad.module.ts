import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { SanidadService } from './sanidad.service';
import { SanidadController } from './sanidad.controller';
import { EventoSanitario } from './evento-sanitario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([EventoSanitario])],
  providers: [SanidadService],
  controllers: [SanidadController],
  exports: [SanidadService],
})
export class SanidadModule {}