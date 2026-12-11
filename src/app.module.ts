import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AppController } from './app.controller';
import { AppService } from './app.service';

// Módulos de la App
import { AuthModule } from './auth/auth.module';
import { AnimalesModule } from './animales/animales.module';
import { ProduccionModule } from './produccion/produccion.module';
import { SanidadModule } from './sanidad/sanidad.module';
import { ReproduccionModule } from './reproduccion/reproduccion.module';
import { AlertasModule } from './alertas/alertas.module';
import { IaModule } from './ia/ia.module'; // <-- IMPORTANTE: Módulo de IA

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: 'postgres',
        host: config.get<string>('DB_HOST'),
        port: config.get<number>('DB_PORT'),
        username: config.get<string>('DB_USERNAME'),
        password: config.get<string>('DB_PASSWORD'),
        database: config.get<string>('DB_NAME'),
        autoLoadEntities: true,
        synchronize: false,
        ssl: { rejectUnauthorized: false }, // Necesario para Neon
      }),
    }),
    AuthModule,
    AnimalesModule,
    ProduccionModule,
    SanidadModule,
    ReproduccionModule,
    AlertasModule,
    IaModule, // <-- IMPORTANTE: Registrado aquí
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}