import { PartialType } from '@nestjs/mapped-types';
import { CrearAnimalDto } from './crear-animal.dto';

export class ActualizarAnimalDto extends PartialType(CrearAnimalDto) {}