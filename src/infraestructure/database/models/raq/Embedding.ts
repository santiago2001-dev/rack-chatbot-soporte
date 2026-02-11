// models/Embedding.ts
import { Model, DataTypes } from "sequelize";
import sequelize from "../../sequelize";

export class Embedding extends Model {}

Embedding.init({
  id: {
    type: DataTypes.UUID,
    primaryKey: true,
    defaultValue: DataTypes.UUIDV4
  },
  embedding: DataTypes.BLOB // pgvector se maneja vía SQL raw
}, { sequelize, tableName: "embeddings" });
