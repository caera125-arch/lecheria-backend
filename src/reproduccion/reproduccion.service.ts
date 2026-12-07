import { Injectable, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventoReproductivo } from './evento-reproductivo.entity';
import { CrearEventoReproductivoDto } from './dto/crear-evento-reproductivo.dto';

@Injectable()
export class ReproduccionService {
  constructor(
    @InjectRepository(EventoReproductivo)
    private eventosRepo: Repository<EventoReproductivo>,
  ) {}

  async crear(dto: CrearEventoReproductivoDto, registradoPor: number) {
    // Verificar que el animal existe
    const animal = await this.eventosRepo.manager
      .createQueryBuilder()
      .select(['a.id AS id', 'a.arete AS arete', 'a.estado AS estado'])
      .from('animales', 'a')
      .where('a.id = :id', { id: dto.animalId })
      .getRawOne();

    if (!animal) {
      throw new BadRequestException(`Animal ${dto.animalId} no existe`);
    }

    if (['vendida', 'muerta'].includes(animal.estado)) {
      throw new BadRequestException(
        `Animal ${animal.arete} está en estado '${animal.estado}' y no puede recibir eventos reproductivos`,
      );
    }

        // Calcular fecha de parto estimada si es inseminación
    let fechaPartoEstimada: string | undefined = undefined;
    if (dto.tipo === 'inseminacion' || dto.tipo === 'monta') {
      const fecha = new Date(dto.fecha);
      fecha.setDate(fecha.getDate() + 283);
      fechaPartoEstimada = fecha.toISOString().split('T')[0];
    }
    

    const evento = this.eventosRepo.create({
      animalId: dto.animalId,
      tipo: dto.tipo,
      fecha: dto.fecha,
      toroId: dto.toroId,
      pajilla: dto.pajilla,
      resultado: dto.resultado,
      fechaPartoEstimada,
      notas: dto.notas,
      registradoPor,
    });

    const guardado = await this.eventosRepo.save(evento);

    // Si es parto, actualizar estado del animal a 'activa'
    if (dto.tipo === 'parto') {
      await this.eventosRepo.manager
        .createQueryBuilder()
        .update('animales')
        .set({ estado: 'activa' })
        .where('id = :id', { id: dto.animalId })
        .execute();
    }

    return guardado;
  }

  async historialAnimal(animalId: number) {
    return this.eventosRepo.find({
      where: { animalId },
      order: { fecha: 'DESC' },
    });
  }

  async proximosPartos() {
    const raw = await this.eventosRepo
      .createQueryBuilder('er')
      .select([
        'er.id AS id',
        'er.animal_id AS animalId',
        'er.tipo AS tipo',
        'er.fecha AS fecha',
        'er.fecha_parto_estimada AS fechaPartoEstimada',
        'a.arete AS arete',
        'a.nombre AS nombre',
        "TO_CHAR(er.fecha_parto_estimada - CURRENT_DATE, 'FM999') AS diasRestantes",
      ])
      .innerJoin('animales', 'a', 'a.id = er.animal_id')
      .where('er.fecha_parto_estimada IS NOT NULL')
      .andWhere('er.fecha_parto_estimada >= CURRENT_DATE')
      .andWhere('er.fecha_parto_estimada <= CURRENT_DATE + 30')
      .orderBy('er.fecha_parto_estimada', 'ASC')
      .getRawMany();

    return raw;
  }
}