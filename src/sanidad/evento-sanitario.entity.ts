import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('eventos_sanitarios')
export class EventoSanitario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'animal_id' })
  animalId: number;

  @Column({ length: 30 })
  tipo: string;

  @Column({ length: 100, nullable: true })
  producto: string;

  @Column({ length: 50, nullable: true })
  dosis: string;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ name: 'proxima_dosis', type: 'date', nullable: true })
  proximaDosis: string;

  @Column({ name: 'dias_retiro_leche', default: 0 })
  diasRetiroLeche: number;

  @Column({ name: 'veterinario_id', nullable: true })
  veterinarioId: number;

  @Column({ type: 'text', nullable: true })
  notas: string;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}