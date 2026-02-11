// infrastructure/repositories/SequelizeRagRepository.ts

import sequelize from "../sequelize";
import { Document } from "../models/raq/Document";
import { DocumentChunk } from "../models/raq/DocumentChunk";
import { v4 as uuid } from "uuid";

export class SequelizeRagRepository  {

  async saveDocument(data: {
    source: string;
    firebase_id: string;
    title: string;
    metadata?: any;
  }): Promise<{ id: string }> {

    const doc = await Document.create({
      source: data.source,
      firebase_id: data.firebase_id,
      title: data.title,
      metadata: data.metadata
    });

    return { id: doc.id as string };
  }

  async saveChunk(data: {
    documentId: string;
    content: string;
    chunkIndex: number;
  }): Promise<{ id: string }> {

    const chunk = await DocumentChunk.create({
      document_id: data.documentId,
      content: data.content,
      chunk_index: data.chunkIndex
    } as any);

    return { id: chunk.id as string };
  }

  async saveEmbedding(data: {
    chunkId: string;
    embedding: number[];
  }): Promise<void> {

    await sequelize.query(
        `
        INSERT INTO embeddings (id, chunk_id, embedding)
        VALUES (:id, :chunkId, :embedding::vector)
        `,
        {
          replacements: {
            id: uuid(),
            chunkId: data.chunkId,
            embedding: `[${data.embedding.join(",")}]`
          }
        }
      );
    }      


    // infrastructure/repositories/SequelizeRagRepository.ts
async similaritySearch(
    embedding: number[],
    limit = 5
  ): Promise<{ content: string; score: number }[]> {
  
    const [results] = await sequelize.query(
      `
      SELECT
        dc.content,
        1 - (e.embedding <-> :embedding::vector) AS score
      FROM embeddings e
      JOIN document_chunks dc ON dc.id = e.chunk_id
      ORDER BY e.embedding <-> :embedding::vector
      LIMIT :limit
      `,
      {
        replacements: {
          embedding: `[${embedding.join(",")}]`,
          limit
        }
      }
    );
  
    return results as any[];
  }
  
}

