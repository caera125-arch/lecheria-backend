import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AnimalesService } from './animales.service';
import { AnimalesController } from './animales.controller';
import { Animal } from './animal.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Animal])],
  providers: [AnimalesService],
  controllers: [AnimalesController],
  exports: [AnimalesService],
})
export class AnimalesModule {}