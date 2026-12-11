import { IsString, IsOptional, IsIn, IsDateString, IsNumber, MaxLength } from 'class-validator';

export class CrearAnimalDto {
  @IsString()
  @MaxLength(50)
  arete: string;

  @IsOptional()
  @IsString()
  @MaxLength(100)
  nombre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(50)
  raza?: string;

  @IsIn(['M', 'H'])
  sexo: string;

  @IsOptional()
  @IsDateString()
  fechaNacimiento?: string;

  @IsOptional()
  @IsNumber()
  pesoActual?: number;

  @IsOptional()
  @IsIn(['activa', 'seca', 'vendida', 'muerta', 'novilla', 'ternera', 'ternero'])
  estado?: string;

  @IsOptional()
  @IsString()
  fotoUrl?: string;

  @IsOptional()
  @IsNumber()
  madreId?: number;

  @IsOptional()
  @IsNumber()
  padreId?: number;
  @IsOptional()
  @IsString()
  @MaxLength(150)
  padre?: string;

  @IsOptional()
  @IsString()
  @MaxLength(150)
  madre?: string;
}
