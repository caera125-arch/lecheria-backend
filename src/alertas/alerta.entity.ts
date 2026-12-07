import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('alertas')
export class Alerta {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'animal_id', nullable: true })
  animalId: number;

  @Column({ length: 30 })
  tipo: string;

  @Column({ type: 'text', nullable: true })
  mensaje: string;

  @Column({ name: 'fecha_alerta', type: 'date', nullable: true })
  fechaAlerta: string;

  @Column({ default: false })
  resuelta: boolean;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}