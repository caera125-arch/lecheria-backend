import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn } from 'typeorm';

@Entity('animales')
export class Animal {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true, length: 50 })
  arete: string;

  @Column({ length: 100, nullable: true })
  nombre: string;

  @Column({ length: 50, nullable: true })
  raza: string;

  @Column({ length: 1 })
  sexo: string;

  @Column({ name: 'fecha_nacimiento', type: 'date', nullable: true })
  fechaNacimiento: string;

  @Column({ name: 'peso_actual', type: 'decimal', precision: 6, scale: 2, nullable: true })
  pesoActual: number;

  @Column({ length: 20, default: 'activa' })
  estado: string;

  @Column({ name: 'foto_url', type: 'text', nullable: true })
  fotoUrl: string;

  @Column({ name: 'madre_id', nullable: true })
  madreId: number;

  @Column({ name: 'padre_id', nullable: true })
  padreId: number;

  @Column({ length: 150, nullable: true })
  padre: string;

  @Column({ length: 150, nullable: true })
  madre: string;

  @Column({ name: 'finca_id' })
  fincaId: number;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}