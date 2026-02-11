// application/usecases/AskRagUseCase.ts
import OpenAI, { AzureOpenAI } from "openai";
import { SequelizeRagRepository } from "../../infraestructure/database/repositorys/SequelizeRagRepository";
import { EmbeddingService } from "../../infraestructure/openai/EmbeddingService";
import { buildPrompt } from "../helpers/promp";
import { env } from "../../config/env";

export class AskRagUseCase {
  constructor(
    private ragRepo: SequelizeRagRepository,
    private embeddingService: EmbeddingService
  ) {}

  async execute(question: string): Promise<string> {
    // 1️⃣ Embedding de la pregunta
    const queryEmbedding = await this.embeddingService.generateEmbedding(
      question
    );

    // 2️⃣ Vector search
    const results = await this.ragRepo.similaritySearch(queryEmbedding, 5);

    if (!results.length) {
      return "No tengo información suficiente para responder.";
    }

    // 3️⃣ Contexto
    const context = results.map((r) => r.content).join("\n---\n");

    // 4️⃣ Prompt
    const prompt = buildPrompt(context, question);

    // 5️⃣ Llamada a Azure OpenAI
    // infrastructure/openai/AzureOpenAIClient.ts

    const endpoint = env.openai_embedding.endpoint;
    const modelName = env.openai_chat.model;
    const deployment = env.openai_chat.model;

    const apiKey = env.openai_chat.apiKey;
    const apiVersion = env.openai_chat.apiVersion;
    const options = {endpoint , apiKey, deployment, apiVersion };

    const client = new AzureOpenAI(options);

    const response = await client.chat.completions.create({
      messages: [
        { role: "system", content: env.openai_chat.roleChat },
        { role: "user", content: prompt },
      ],
      max_completion_tokens: 16384,
      model: modelName,
    });

    return response.choices[0].message?.content || "No response";
  }
}
