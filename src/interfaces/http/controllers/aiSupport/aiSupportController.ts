import { AskRagUseCase } from "../../../../domain/usecases/AskRagUseCase";
import { IngestFirestoreToRagUseCase } from "../../../../domain/usecases/ImportFirebaseDocsUseCase";

export class AiSupportController {
  constructor(
    private usecaseImport: IngestFirestoreToRagUseCase,
    private UseCaseQuery: AskRagUseCase
  ) {}
  async importFaqs(req: any, res: any) {
    try {
      await this.usecaseImport.execute();
      res.status(200).send({ message: "FAQs imported successfully." });
    } catch (error) {
      console.error("Error importing FAQs:", error);
      res.status(500).send({ message: "Error importing FAQs." });
    }
  }

  async queryFaq(req: any, res: any) {
    try {
      const { question } = req.body;

      if (!question) {
        return res.status(400).json({ error: "Question is required" });
      }
      const answer = await this.UseCaseQuery.execute(question);
      res.status(200).send({ answer });
    } catch (error) {
      console.error("Error querying FAQ:", error);
      res.status(500).send({ message: "Error querying FAQ." });
    }
  }
}
