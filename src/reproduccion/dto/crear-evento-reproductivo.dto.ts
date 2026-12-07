import {
  IsString,
  IsOptional,
  IsIn,
  IsDateString,
  IsInt,
  MaxLength,
} from 'class-validator';

export class CrearEventoReproductivoDto {
  @IsInt()
  animalId: number;

  @IsIn(['celo', 'monta', 'inseminacion', 'diagnostico', 'parto', 'secado'])
  tipo: string;

  @IsDateString()
  fecha: string;

  @IsOptional()
  @IsInt()
  toroId?: number;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  pajilla?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  resultado?: string;

  @IsOptional()
  @IsString()
  notas?: string;
}