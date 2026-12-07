import {
  Controller, Get, Post, Body, Param, ParseIntPipe, UseGuards, Req,
} from '@nestjs/common';
import { ReproduccionService } from './reproduccion.service';
import { CrearEventoReproductivoDto } from './dto/crear-evento-reproductivo.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('reproduccion')
@UseGuards(JwtAuthGuard)
export class ReproduccionController {
  constructor(private readonly reproduccionService: ReproduccionService) {}

  @Post()
  @UseGuards(RolesGuard)
  @Roles('admin', 'veterinario', 'mayordomo')
  crear(@Body() dto: CrearEventoReproductivoDto, @Req() req: any) {
    return this.reproduccionService.crear(dto, req.user.id);
  }

  @Get('animal/:id')
  historial(@Param('id', ParseIntPipe) id: number) {
    return this.reproduccionService.historialAnimal(id);
  }

  @Get('proximos-partos')
  proximosPartos() {
    return this.reproduccionService.proximosPartos();
  }
}