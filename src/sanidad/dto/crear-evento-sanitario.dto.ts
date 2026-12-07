import {
  IsString,
  IsOptional,
  IsIn,
  IsDateString,
  IsInt,
  Min,
  MaxLength,
} from 'class-validator';

export class CrearEventoSanitarioDto {
  @IsInt()
  animalId: number;

  @IsIn(['vacuna', 'desparasitacion', 'tratamiento', 'mastitis', 'otro'])
  tipo: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  producto?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  dosis?: string;

  @IsDateString()
  fecha: string;

  @IsOptional()
  @IsDateString()
  proximaDosis?: string;

  @IsOptional()
  @IsInt()
  @Min(0)
  diasRetiroLeche?: number;

  @IsOptional()
  @IsInt()
  veterinarioId?: number;

  @IsOptional()
  @IsString()
  notas?: string;
}