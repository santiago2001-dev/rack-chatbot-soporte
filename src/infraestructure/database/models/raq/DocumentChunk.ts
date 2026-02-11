// models/raq/DocumentChunk.ts
import { DataTypes, Model, Optional } from "sequelize";
import sequelize from "../../sequelize";

export interface DocumentChunkAttributes {
  id: string;
  document_id: string;
  content: string;
  chunk_index: number;
}

export interface DocumentChunkCreationAttributes
  extends Optional<DocumentChunkAttributes, "id"> {}

export class DocumentChunk
  extends Model<DocumentChunkAttributes, DocumentChunkCreationAttributes>
  implements DocumentChunkAttributes
{
  public id!: string;
  public document_id!: string;
  public content!: string;
  public chunk_index!: number;
}

DocumentChunk.init(
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
      defaultValue: DataTypes.UUIDV4
    },
    document_id: {
      type: DataTypes.UUID,
      allowNull: false
    },
    content: DataTypes.TEXT,
    chunk_index: DataTypes.INTEGER
  },
  { sequelize, tableName: "document_chunks" }
);
