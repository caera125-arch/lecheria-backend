import { IsDateString, IsArray, ValidateNested, ArrayMinSize, IsString } from 'class-validator';
import { Type } from 'class-transformer';
import { RegistroOrdeñoDto } from './registro-ordeño.dto';

export class CrearOrdeñoDto {
  @IsDateString()
  fecha: string;

  @IsString() // <-- Cambiado para que no bloquee la "ñ"
  turno: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => RegistroOrdeñoDto)
  registros: RegistroOrdeñoDto[];
}