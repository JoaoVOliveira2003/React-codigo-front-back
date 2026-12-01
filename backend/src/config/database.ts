import { Sequelize } from "sequelize";
import "pg";

export const conecta = new Sequelize(
  process.env.DB_NAME || "codigoreactcompleto",
  process.env.DB_USER || "postgres",
  process.env.DB_PASS || "senha",
  {
    host: process.env.DB_HOST || "localhost",
    port: 5432,
    dialect: "postgres",
    logging: false,
  }
);
