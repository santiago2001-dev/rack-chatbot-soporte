// models/raq/Document.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../sequelize";

export interface DocumentAttributes {
  id: string;
  source: string;
  firebase_id: string;
  title: string;
  metadata?: any;
}

export interface DocumentCreationAttributes
  extends Optional<DocumentAttributes, "id"> {}

export class Document
  extends Model<DocumentAttributes, DocumentCreationAttributes>
  implements DocumentAttributes
{
  public id!: string;
  public source!: string;
  public firebase_id!: string;
  public title!: string;
  public metadata?: any;
}

Document.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    source: DataTypes.STRING,
    firebase_id: DataTypes.STRING,
    title: DataTypes.TEXT,
    metadata: DataTypes.JSONB
  },
  {
    sequelize,
    tableName: "documents"
  }
);
