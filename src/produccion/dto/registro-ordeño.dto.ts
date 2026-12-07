import { IsNumber, IsInt, Min, IsOptional, IsBoolean } from 'class-validator';

export class RegistroOrdeñoDto {
  @IsInt()
  animalId: number;

  @IsNumber()
  @Min(0)
  litros: number;

  @IsOptional()
  @IsBoolean()
  esDescarte?: boolean;
}