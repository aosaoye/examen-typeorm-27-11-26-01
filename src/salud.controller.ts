import { Controller, Get } from "@nestjs/common";
import { DataSource } from "typeorm";

@Controller("salud")
export class SaludController {
  constructor(private readonly dataSource: DataSource) {}

  @Get()
  async comprobarConexion() {
    const [row] = await this.dataSource.query(
      "SELECT current_database() AS base, current_timestamp AS hora",
    );
    return { estado: "ok", base: row.base, hora: row.hora };
  }
}
