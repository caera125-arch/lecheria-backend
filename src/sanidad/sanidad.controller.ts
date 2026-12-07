import {
  Controller, Get, Post, Body, Param, Query, ParseIntPipe, UseGuards, Req,
} from '@nestjs/common';
import { SanidadService } from './sanidad.service';
import { CrearEventoSanitarioDto } from './dto/crear-evento-sanitario.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('sanidad')
@UseGuards(JwtAuthGuard)
export class SanidadController {
  constructor(private readonly sanidadService: SanidadService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles('admin', 'veterinario')
  crear(@Body() dto: CrearEventoSanitarioDto, @Req() req: any) {
    return this.sanidadService.crear(dto, req.user.id);
  }

  @Get('animal/:id')
  historial(@Param('id', ParseIntPipe) id: number) {
    return this.sanidadService.historialAnimal(id);
  }

  @Get('retiros-activos')
  retirosActivos(@Query('fecha') fecha?: string) {
    return this.sanidadService.retirosActivos(fecha);
  }
}