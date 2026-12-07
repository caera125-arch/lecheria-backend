import {
  Controller, Get, Post, Body, Param, Query, ParseIntPipe, UseGuards, Req,
} from '@nestjs/common';
import { ProduccionService } from './produccion.service';
import { CrearOrdeñoDto } from './dto/crear-ordeño.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('produccion')
@UseGuards(JwtAuthGuard)
export class ProduccionController {
  constructor(private readonly produccionService: ProduccionService) {}

  @Post('ordeno')
  registrar(@Body() dto: CrearOrdeñoDto, @Req() req: any) {
    return this.produccionService.registrarOrdeño(dto, req.user.id);
  }

  @Get('dia/:fecha')
  listarPorDia(@Param('fecha') fecha: string) {
    return this.produccionService.listarPorDia(fecha);
  }

  @Get('animal/:id')
  historial(
    @Param('id', ParseIntPipe) id: number,
    @Query('desde') desde?: string,
    @Query('hasta') hasta?: string,
  ) {
    return this.produccionService.historialAnimal(id, desde, hasta);
  }

  @Get('resumen')
  resumen(@Query('desde') desde: string, @Query('hasta') hasta: string) {
    return this.produccionService.resumen(desde, hasta);
  }
}