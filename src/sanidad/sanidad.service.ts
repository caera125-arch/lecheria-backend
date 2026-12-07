import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { EventoSanitario } from './evento-sanitario.entity';
import { CrearEventoSanitarioDto } from './dto/crear-evento-sanitario.dto';

@Injectable()
export class SanidadService {
  constructor(
    @InjectRepository(EventoSanitario)
    private eventosRepo: Repository<EventoSanitario>,
  ) {}

  async crear(dto: CrearEventoSanitarioDto, veterinarioId: number) {
    // Verificar que el animal existe y está activo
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
        `Animal ${animal.arete} está en estado '${animal.estado}' y no puede recibir eventos sanitarios`,
      );
    }

    const evento = this.eventosRepo.create({
      animalId: dto.animalId,
      tipo: dto.tipo,
      producto: dto.producto,
      dosis: dto.dosis,
      fecha: dto.fecha,
      proximaDosis: dto.proximaDosis,
      diasRetiroLeche: dto.diasRetiroLeche ?? 0,
      veterinarioId,
      notas: dto.notas,
    });

    return this.eventosRepo.save(evento);
  }

  async historialAnimal(animalId: number) {
    return this.eventosRepo.find({
      where: { animalId },
      order: { fecha: 'DESC' },
    });
  }

  async retirosActivos(fecha?: string) {
    const fechaConsulta = fecha || new Date().toISOString().split('T')[0];

    const raw = await this.eventosRepo
      .createQueryBuilder('es')
      .select([
        'es.id AS id',
        'es.animal_id AS animalId',
        'es.tipo AS tipo',
        'es.producto AS producto',
        'es.fecha AS fecha',
        'es.dias_retiro_leche AS diasRetiroLeche',
        "TO_CHAR(es.fecha + (es.dias_retiro_leche || ' days')::interval, 'YYYY-MM-DD') AS finRetiro",
        'a.arete AS arete',
        'a.nombre AS nombre',
      ])
      .innerJoin('animales', 'a', 'a.id = es.animal_id')
      .where('es.dias_retiro_leche > 0')
      .andWhere("TO_CHAR(es.fecha + (es.dias_retiro_leche || ' days')::interval, 'YYYY-MM-DD') >= :fecha", {
        fecha: fechaConsulta,
      })
      .orderBy('finRetiro', 'ASC')
      .getRawMany();

    return raw;
  }
}