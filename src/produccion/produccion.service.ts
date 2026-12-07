import { Injectable, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, DataSource, Between } from 'typeorm';
import { ProduccionLeche } from './produccion.entity';
import { CrearOrdeñoDto } from './dto/crear-ordeño.dto';

@Injectable()
export class ProduccionService {
  constructor(
    @InjectRepository(ProduccionLeche)
    private produccionRepo: Repository<ProduccionLeche>,
    private dataSource: DataSource,
  ) {}

  async registrarOrdeño(dto: CrearOrdeñoDto, registradoPor: number) {
    // 1. Limpiamos el turno para evitar el error de la "ñ" desde Flutter Web
    let turnoLimpio = dto.turno.toLowerCase();
    if (turnoLimpio.includes('ana') || turnoLimpio.includes('aña')) {
      turnoLimpio = 'mañana'; // Lo forzamos a la palabra correcta
    }

    const queryRunner = this.dataSource.createQueryRunner();
    await queryRunner.connect();
    await queryRunner.startTransaction();

    try {
      const resultados: ProduccionLeche[] = [];

      for (const reg of dto.registros) {
        // 2. Verificar que el animal existe
        const animal = await queryRunner.manager
          .createQueryBuilder()
          .select([
            'a.id AS id',
            'a.arete AS arete',
            'a.estado AS estado',
          ])
          .from('animales', 'a')
          .where('a.id = :id', { id: reg.animalId })
          .getRawOne();

        if (!animal) {
          throw new BadRequestException(`Animal ${reg.animalId} no existe`);
        }

        // 3. Solo vacas activas producen (las secas NO)
        if (animal.estado !== 'activa') {
          throw new BadRequestException(
            `Animal ${animal.arete} está en estado '${animal.estado}' y no produce leche. Solo vacas 'activa' producen.`,
          );
        }

        // 4. Verificar retiro activo
        const retiro = await queryRunner.manager
          .createQueryBuilder()
          .select('es.id AS id')
          .from('eventos_sanitarios', 'es')
          .where('es.animal_id = :id', { id: reg.animalId })
          .andWhere('es.dias_retiro_leche > 0')
          .andWhere(`es.fecha + (es.dias_retiro_leche || ' days')::interval >= :hoy`, {
            hoy: dto.fecha,
          })
          .getRawOne();

        const esDescarte = !!retiro;

        // 5. Verificar duplicado (animal + fecha + turno) usando el turno limpio
        const existe = await queryRunner.manager
          .createQueryBuilder()
          .select('p.id AS id')
          .from('produccion_leche', 'p')
          .where('p.animal_id = :animalId', { animalId: reg.animalId })
          .andWhere('p.fecha = :fecha', { fecha: dto.fecha })
          .andWhere('p.turno = :turno', { turno: turnoLimpio })
          .getRawOne();

        if (existe) {
          throw new ConflictException(
            `Ya existe registro para el animal ${animal.arete} en ${dto.fecha} - ${turnoLimpio}`,
          );
        }

        // 6. Insertar usando el turno limpio
        const nuevo = queryRunner.manager.create(ProduccionLeche, {
          animalId: reg.animalId,
          fecha: dto.fecha,
          turno: turnoLimpio,
          litros: reg.litros,
          esDescarte,
          registradoPor,
        });
        resultados.push(await queryRunner.manager.save(nuevo));
      }

      await queryRunner.commitTransaction();
      return {
        mensaje: `${resultados.length} registros guardados`,
        registros: resultados,
      };
    } catch (err) {
      await queryRunner.rollbackTransaction();
      throw err;
    } finally {
      await queryRunner.release();
    }
  }

  async listarPorDia(fecha: string) {
    return this.produccionRepo.find({
      where: { fecha },
      order: { animalId: 'ASC' },
    });
  }

  async historialAnimal(animalId: number, desde?: string, hasta?: string) {
    const where: any = { animalId };
    if (desde && hasta) where.fecha = Between(desde, hasta);
    return this.produccionRepo.find({
      where,
      order: { fecha: 'DESC', turno: 'DESC' },
    });
  }

  async resumen(desde: string, hasta: string) {
    const raw = await this.produccionRepo
      .createQueryBuilder('p')
      .select("TO_CHAR(p.fecha, 'YYYY-MM-DD')", 'fecha')
      .addSelect('SUM(p.litros)', 'totalLitros')
      .addSelect('SUM(CASE WHEN p.es_descarte THEN p.litros ELSE 0 END)', 'litrosDescarte')
      .addSelect('COUNT(DISTINCT p.animal_id)', 'vacas')
      .where("TO_CHAR(p.fecha, 'YYYY-MM-DD') BETWEEN :desde AND :hasta", { desde, hasta })
      .groupBy("TO_CHAR(p.fecha, 'YYYY-MM-DD')")
      .orderBy('fecha', 'ASC')
      .getRawMany();

    return raw.map((r) => ({
      fecha: r.fecha,
      totalLitros: parseFloat(r.totalLitros),
      litrosDescarte: parseFloat(r.litrosDescarte || 0),
      vacas: parseInt(r.vacas, 10),
    }));
  }
}