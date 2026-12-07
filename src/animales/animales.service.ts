import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, ILike } from 'typeorm';
import { Animal } from './animal.entity';
import { CrearAnimalDto } from './dto/crear-animal.dto';
import { ActualizarAnimalDto } from './dto/actualizar-animal.dto';

@Injectable()
export class AnimalesService {
  constructor(
    @InjectRepository(Animal)
    private animalesRepo: Repository<Animal>,
  ) {}

  async crear(dto: CrearAnimalDto, fincaId: number): Promise<Animal> {
    const existe = await this.animalesRepo.findOne({ where: { arete: dto.arete } });
    if (existe) {
      throw new ConflictException(`El arete ${dto.arete} ya está registrado`);
    }
    const animal = this.animalesRepo.create({ ...dto, fincaId });
    return this.animalesRepo.save(animal);
  }

  async listar(fincaId: number, estado?: string, q?: string): Promise<Animal[]> {
    if (q) {
      return this.animalesRepo.find({
        where: [
          { fincaId, arete: ILike(`%${q}%`) },
          { fincaId, nombre: ILike(`%${q}%`) },
        ],
        order: { arete: 'ASC' },
      });
    }
    const where: any = { fincaId };
    if (estado) where.estado = estado;
    return this.animalesRepo.find({ where, order: { arete: 'ASC' } });
  }

  async listarEnOrdeño(fincaId: number): Promise<Animal[]> {
    return this.animalesRepo.find({
      where: { fincaId, estado: 'activa', sexo: 'H' },
      order: { arete: 'ASC' },
    });
  }

  async buscarPorId(id: number, fincaId: number): Promise<Animal> {
    const animal = await this.animalesRepo.findOne({ where: { id, fincaId } });
    if (!animal) throw new NotFoundException(`Animal ${id} no encontrado`);
    return animal;
  }

  async actualizar(id: number, dto: ActualizarAnimalDto, fincaId: number): Promise<Animal> {
    const animal = await this.buscarPorId(id, fincaId);
    Object.assign(animal, dto);
    return this.animalesRepo.save(animal);
  }

  async eliminar(id: number, fincaId: number): Promise<{ mensaje: string }> {
    const animal = await this.buscarPorId(id, fincaId);
    animal.estado = 'vendida';
    await this.animalesRepo.save(animal);
    return { mensaje: `Animal ${animal.arete} marcado como vendido` };
  }
}