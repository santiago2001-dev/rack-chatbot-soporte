// src/infrastructure/database/sequelize.ts
import { Sequelize } from "sequelize";
import { env } from "../../config/env";

const sequelize = new Sequelize(
  env.db.name,
  env.db.user,
  env.db.password,
  {
    host: env.db.host,
    port: env.db.port,
    dialect: "postgres",
    dialectOptions: {
      ssl: {
        require: true,
        rejectUnauthorized: false,
      },
    },
    logging: false
  }
);

export default sequelize;
