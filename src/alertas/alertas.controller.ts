import {
  Controller, Get, Post, Patch, Param, Query, ParseIntPipe, UseGuards,
} from '@nestjs/common';
import { AlertasService } from './alertas.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('alertas')
@UseGuards(JwtAuthGuard)
export class AlertasController {
  constructor(private readonly alertasService: AlertasService) {}

  @Get()
  listar(@Query('pendientes') pendientes?: string) {
    const soloPendientes = pendientes !== 'false';
    return this.alertasService.listar(soloPendientes);
  }

  @Patch(':id/resolver')
  resolver(@Param('id', ParseIntPipe) id: number) {
    return this.alertasService.resolver(id);
  }

  @Post('generar')
  @UseGuards(RolesGuard)
  @Roles('admin', 'veterinario', 'mayordomo')
  generar() {
    return this.alertasService.generar();
  }
}