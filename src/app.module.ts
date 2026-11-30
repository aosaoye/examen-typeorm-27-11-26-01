import { Module } from "@nestjs/common";
import { ConfigModule, ConfigService } from "@nestjs/config";
import { TypeOrmModule } from "@nestjs/typeorm";
import { resolve } from "node:path";
import { ProyeccionModule } from "./proyeccion/proyeccion.module";
import { SaludController } from "./salud.controller";
import { AulaModule } from './aula/aula.module';
import { IncidenciasModule } from './incidencias/incidencias.module';
import { MedidasCorrectivasModule } from './medidas-correctivas/medidas-correctivas.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: [resolve(__dirname, "../.env"), resolve(__dirname, "../.env.example")],
    }),
    TypeOrmModule.forRootAsync({
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        type: "postgres",
        host: config.getOrThrow<string>("DB_HOST"),
        port: Number(config.getOrThrow<string>("DB_PORT")),
        username: config.getOrThrow<string>("DB_USER"),
        password: config.getOrThrow<string>("DB_PASSWORD"),
        database: config.getOrThrow<string>("DB_NAME"),
        autoLoadEntities: true,
        synchronize: true,
      }),
    }),
    ProyeccionModule,
    AulaModule,
    IncidenciasModule,
    MedidasCorrectivasModule,
  ],
  controllers: [SaludController],
})
export class AppModule {}
