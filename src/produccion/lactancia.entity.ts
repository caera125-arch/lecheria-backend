import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('lactancias')
export class Lactancia {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'animal_id' })
  animalId: number;

  @Column({ name: 'fecha_inicio', type: 'date' })
  fechaInicio: string;

  @Column({ name: 'fecha_fin', type: 'date', nullable: true })
  fechaFin: string;

  @Column({ name: 'litros_totales', type: 'decimal', precision: 10, scale: 2, default: 0 })
  litrosTotales: number;

  @Column({ name: 'promedio_diario', type: 'decimal', precision: 6, scale: 2, default: 0 })
  promedioDiario: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}