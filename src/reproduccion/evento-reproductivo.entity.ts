import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('eventos_reproductivos')
export class EventoReproductivo {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'animal_id' })
  animalId: number;

  @Column({ length: 20 })
  tipo: string;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ name: 'toro_id', nullable: true })
  toroId: number;

  @Column({ length: 50, nullable: true })
  pajilla: string;

  @Column({ length: 50, nullable: true })
  resultado: string;

  @Column({ name: 'fecha_parto_estimada', type: 'date', nullable: true })
  fechaPartoEstimada: string;

  @Column({ type: 'text', nullable: true })
  notas: string;

  @Column({ name: 'registrado_por', nullable: true })
  registradoPor: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}