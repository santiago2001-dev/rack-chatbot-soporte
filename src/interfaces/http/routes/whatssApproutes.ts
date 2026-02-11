// src/infrastructure/http/routes.ts
import { Router } from "express";
import { ProcessIncomingMessage } from "../../../domain/usecases/ProcessIncomingMessage";
import { ConversationFlowService } from "../../../application/services/ConversationFlowService";
import { WhatsAppService } from "../../../application/services/WhatsAppService";
import { ButtonRepository } from "../../../infraestructure/database/repositorys/ButtonRepository";
import { WebhookController } from "../controllers/whatssApp/WebhookController";

const router = Router();

// Inyección manual (simple y clara)


const flowService = new ConversationFlowService();
const buttonsRepo = new ButtonRepository();
const whatsappService = new WhatsAppService();

const usecase = new ProcessIncomingMessage(flowService, buttonsRepo, whatsappService);
const controller = new WebhookController(usecase);

router.post("/", (req, res) => controller.handle(req, res));

router.get("/", (req, res) => controller.verify(req, res));


export default router;
