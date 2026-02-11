// infrastructure/openai/EmbeddingService.ts
import { AzureOpenAI } from "openai";
import { env } from "../../config/env";

  const client = new AzureOpenAI({
  endpoint: env.openai_embedding.endpoint,
  apiKey: env.openai_embedding.apiKey,
  deployment: env.openai_embedding.deployment,
  apiVersion: env.openai_embedding.apiVersion,
});



export class EmbeddingService {
  async embed(text: string): Promise<number[]> {
    const res = await client.embeddings.create({
      model: env.openai_embedding.deployment,
      input: text,
    });
    return res.data[0].embedding;
  }

  async generateEmbedding(text: string): Promise<number[]> {
    const res = await client.embeddings.create({
      model: env.openai_embedding.deployment,
      input: text,
    });

    return res.data[0].embedding;
  }
}
