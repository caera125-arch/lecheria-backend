import {
  Controller, Get, Post, Body, Patch, Param, Delete,
  Query, ParseIntPipe, UseGuards, Req,
} from '@nestjs/common';
import { AnimalesService } from './animales.service';
import { CrearAnimalDto } from './dto/crear-animal.dto';
import { ActualizarAnimalDto } from './dto/actualizar-animal.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('animales')
@UseGuards(JwtAuthGuard)
export class AnimalesController {
  constructor(private readonly animalesService: AnimalesService) {}

  @Get()
  listar(@Req() req: any, @Query('estado') estado?: string, @Query('q') q?: string) {
    return this.animalesService.listar(req.user.fincaId, estado, q);
  }

  @Get('en-ordeno')
  listarEnOrdeño(@Req() req: any) {
    return this.animalesService.listarEnOrdeño(req.user.fincaId);
  }

  @Get(':id')
  buscar(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.animalesService.buscarPorId(id, req.user.fincaId);
  }

  @Post()
  @UseGuards(RolesGuard)
  @Roles('admin', 'mayordomo', 'veterinario')
  crear(@Body() dto: CrearAnimalDto, @Req() req: any) {
    return this.animalesService.crear(dto, req.user.fincaId);
  }

  @Patch(':id')
  @UseGuards(RolesGuard)
  @Roles('admin', 'mayordomo')
  actualizar(@Param('id', ParseIntPipe) id: number, @Body() dto: ActualizarAnimalDto, @Req() req: any) {
    return this.animalesService.actualizar(id, dto, req.user.fincaId);
  }

  @Delete(':id')
  @UseGuards(RolesGuard)
  @Roles('admin')
  eliminar(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.animalesService.eliminar(id, req.user.fincaId);
  }
}