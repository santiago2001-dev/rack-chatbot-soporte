// application/usecases/IngestFirestoreToRagUseCase.ts

import { SequelizeRagRepository } from "../../infraestructure/database/repositorys/SequelizeRagRepository";
import { FirestoreService } from "../../infraestructure/firebase/FirestoreService";
import { EmbeddingService } from "../../infraestructure/openai/EmbeddingService";
import { faqMapper, guideMapper, supportSectionMapper } from "../entities/FireStoreFaqDoc";
import { chunkText } from "../helpers/chunkText";

export class IngestFirestoreToRagUseCase {

  constructor(
    private firestore: FirestoreService,
    private ragRepo: SequelizeRagRepository,
    private embeddingService: EmbeddingService
  ) {}

  async execute() {

    const sources = [
      { name: "faqs", mapper: faqMapper },
      { name: "guide", mapper: guideMapper },
      { name: "supportSections", mapper: supportSectionMapper }
    ];

    for (const source of sources) {
      const docs = await this.firestore.getCollection(
        source.name,
        source.mapper
      );

      for (const doc of docs) {

        const { id: documentId } = await this.ragRepo.saveDocument({
          source: source.name,
          firebase_id: doc.id,
          title: doc.title,
          metadata: doc.metadata
        });

        const chunks = chunkText(doc.content, 500);

        for (let i = 0; i < chunks.length; i++) {
          const { id: chunkId } = await this.ragRepo.saveChunk({
            documentId,
            content: chunks[i],
            chunkIndex: i
          });

          const embedding = await this.embeddingService.embed (chunks[i]);

          await this.ragRepo.saveEmbedding({
            chunkId,
            embedding
          });
        }
      }
    }
  }
}
