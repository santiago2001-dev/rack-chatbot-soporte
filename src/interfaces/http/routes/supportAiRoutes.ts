import e, { Router } from "express";
import { AiSupportController } from "../controllers/aiSupport/aiSupportController";
import { FirestoreService } from "../../../infraestructure/firebase/FirestoreService";
import { EmbeddingService } from "../../../infraestructure/openai/EmbeddingService";
import { SequelizeRagRepository } from "../../../infraestructure/database/repositorys/SequelizeRagRepository";
import { IngestFirestoreToRagUseCase } from "../../../domain/usecases/ImportFirebaseDocsUseCase";
import { AskRagUseCase } from "../../../domain/usecases/AskRagUseCase";

const router = Router();
const firestoreService = new FirestoreService();
const embeddingService = new EmbeddingService();
const ragRepository = new SequelizeRagRepository();

const useCaseImport = new IngestFirestoreToRagUseCase(firestoreService, ragRepository,embeddingService);
const useCaseQuery  =  new AskRagUseCase(ragRepository, embeddingService);
const controller  = new  AiSupportController(useCaseImport,useCaseQuery);
router.post("/import-faqs",(req,res)=> controller.importFaqs(req,res));
router.post("/query-faq",(req,res)=> controller.queryFaq(req,res));
export default router;
