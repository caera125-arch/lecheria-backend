import { Controller, Get, Param } from '@nestjs/common';
import { IaService } from './ia.service';

@Controller('ia')
export class IaController {
  constructor(private readonly iaService: IaService) {}

  @Get('toro/:numero')
  buscarToro(@Param('numero') numero: string) {
    return this.iaService.buscarToro(numero);
  }
}