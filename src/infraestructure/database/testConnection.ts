// src/infrastructure/database/testConnection.ts
import sequelize from "./sequelize";

export async function testDbConnection() {
  try {
    await sequelize.authenticate();
    await sequelize.sync({ alter: true });

    console.log("✅ PostgreSQL conectado");
  } catch (error) {
    console.error("❌ Error conectando a la DB:", error);
  }
}
