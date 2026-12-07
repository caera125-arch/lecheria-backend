import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Usuario } from './usuario.entity';

export interface JwtPayload {
  sub: number;
  email: string;
  rol: string;
  fincaId: number;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    config: ConfigService,
    @InjectRepository(Usuario)
    private usuariosRepo: Repository<Usuario>,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: config.get<string>('JWT_SECRET') || 'default_secret',
    });
  }

  async validate(payload: JwtPayload) {
    const usuario = await this.usuariosRepo.findOne({
      where: { id: payload.sub, activo: true },
    });

    if (!usuario) {
      throw new UnauthorizedException('Usuario no válido o inactivo');
    }

    return {
      id: usuario.id,
      email: usuario.email,
      rol: usuario.rol,
      fincaId: usuario.fincaId,
    };
  }
}