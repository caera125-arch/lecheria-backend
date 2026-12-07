import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Alerta } from './alerta.entity';

@Injectable()
export class AlertasService {
  constructor(
    @InjectRepository(Alerta)
    private alertasRepo: Repository<Alerta>,
  ) {}

  async listar(soloPendientes: boolean = true) {
    const where: any = {};
    if (soloPendientes) where.resuelta = false;
    return this.alertasRepo.find({
      where,
      order: { fechaAlerta: 'DESC', id: 'DESC' },
    });
  }

  async resolver(id: number) {
    const alerta = await this.alertasRepo.findOne({ where: { id } });
    if (!alerta) {
      throw new NotFoundException(`Alerta ${id} no encontrada`);
    }
    alerta.resuelta = true;
    return this.alertasRepo.save(alerta);
  }

  async generar() {
    const hoy = new Date().toISOString().split('T')[0];
    const nuevasAlertas: Alerta[] = [];

    await this.alertasRepo
      .createQueryBuilder()
      .delete()
      .where('resuelta = false')
      .andWhere("tipo IN ('retiro_leche', 'parto_proximo', 'secar_animal', 'dias_abiertos', 'vacuna_pendiente')")
      .execute();

    // 1. RETIRO DE LECHE ACTIVO
    const retiros = await this.alertasRepo.manager
      .createQueryBuilder()
      .select([
        'es.animal_id AS animalId',
        'es.producto AS producto',
        "TO_CHAR(es.fecha + (es.dias_retiro_leche || ' days')::interval, 'YYYY-MM-DD') AS finRetiro",
        'a.arete AS arete',
        'a.nombre AS nombre',
      ])
      .from('eventos_sanitarios', 'es')
      .innerJoin('animales', 'a', 'a.id = es.animal_id')
      .where('es.dias_retiro_leche > 0')
      .andWhere("TO_CHAR(es.fecha + (es.dias_retiro_leche || ' days')::interval, 'YYYY-MM-DD') >= :hoy", { hoy })
      .getRawMany();

    for (const r of retiros) {
      nuevasAlertas.push(
        this.alertasRepo.create({
          animalId: r.animalid,
          tipo: 'retiro_leche',
          mensaje: `${r.arete} ${r.nombre || ''}: retiro por ${r.producto} hasta ${r.finretiro}`.trim(),
          fechaAlerta: hoy,
        }),
      );
    }

    // 2. PARTO PRÓXIMO (30 días antes)
    const partosProximos = await this.alertasRepo.manager
      .createQueryBuilder()
      .select([
        'er.animal_id AS animalId',
        'er.fecha_parto_estimada AS fechaParto',
        "TO_CHAR(er.fecha_parto_estimada - CURRENT_DATE, 'FM999') AS dias",
        'a.arete AS arete',
        'a.nombre AS nombre',
      ])
      .from('eventos_reproductivos', 'er')
      .innerJoin('animales', 'a', 'a.id = er.animal_id')
      .where('er.fecha_parto_estimada IS NOT NULL')
      .andWhere('er.fecha_parto_estimada >= CURRENT_DATE')
      .andWhere('er.fecha_parto_estimada <= CURRENT_DATE + 30')
      .getRawMany();

    for (const p of partosProximos) {
      nuevasAlertas.push(
        this.alertasRepo.create({
          animalId: p.animalid,
          tipo: 'parto_proximo',
          mensaje: `${p.arete} ${p.nombre || ''}: parto en ${p.dias} días (${p.fechaparto})`.trim(),
          fechaAlerta: hoy,
        }),
      );
    }

    // 3. SECAR ANIMAL (6.5 meses de gestación = 195 días)
    const paraSecar = await this.alertasRepo.manager
      .createQueryBuilder()
      .select([
        'er.animal_id AS animalId',
        'a.arete AS arete',
        'a.nombre AS nombre',
      ])
      .from('eventos_reproductivos', 'er')
      .innerJoin('animales', 'a', 'a.id = er.animal_id')
      .where("er.tipo IN ('inseminacion', 'monta')")
      .andWhere('er.fecha_parto_estimada IS NOT NULL')
      .andWhere("er.fecha + INTERVAL '195 days' <= CURRENT_DATE")
      .andWhere('er.fecha_parto_estimada >= CURRENT_DATE')
      .andWhere("a.estado = 'activa'")
      .getRawMany();

    for (const s of paraSecar) {
      nuevasAlertas.push(
        this.alertasRepo.create({
          animalId: s.animalid,
          tipo: 'secar_animal',
          mensaje: `${s.arete} ${s.nombre || ''}: ya lleva 6.5 meses de gestación. Secar animal antes del parto.`.trim(),
          fechaAlerta: hoy,
        }),
      );
    }

    // 4. VACUNA PRÓXIMA (7 días)
    const vacunasProximas = await this.alertasRepo.manager
      .createQueryBuilder()
      .select([
        'es.animal_id AS animalId',
        'es.producto AS producto',
        'es.proxima_dosis AS proximaDosis',
        'a.arete AS arete',
        'a.nombre AS nombre',
      ])
      .from('eventos_sanitarios', 'es')
      .innerJoin('animales', 'a', 'a.id = es.animal_id')
      .where('es.proxima_dosis IS NOT NULL')
      .andWhere('es.proxima_dosis >= CURRENT_DATE')
      .andWhere('es.proxima_dosis <= CURRENT_DATE + 7')
      .getRawMany();

    for (const v of vacunasProximas) {
      nuevasAlertas.push(
        this.alertasRepo.create({
          animalId: v.animalid,
          tipo: 'vacuna_pendiente',
          mensaje: `${v.arete} ${v.nombre || ''}: vacuna ${v.producto} el ${v.proximadosis}`.trim(),
          fechaAlerta: hoy,
        }),
      );
    }

    if (nuevasAlertas.length > 0) {
      await this.alertasRepo.save(nuevasAlertas);
    }

    return {
      mensaje: `${nuevasAlertas.length} alertas generadas`,
      alertas: nuevasAlertas,
    };
  }
}