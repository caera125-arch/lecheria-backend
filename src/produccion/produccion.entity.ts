import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('produccion_leche')
export class ProduccionLeche {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'animal_id' })
  animalId: number;

  @Column({ type: 'date' })
  fecha: string;

  @Column({ length: 10 })
  turno: string;

  @Column({ type: 'decimal', precision: 5, scale: 2 })
  litros: number;

  @Column({ name: 'es_descarte', default: false })
  esDescarte: boolean;

  @Column({ name: 'registrado_por', nullable: true })
  registradoPor: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}