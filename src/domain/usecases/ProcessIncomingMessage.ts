// domain/usecases/ProcessIncomingMessage.ts
import { ConversationFlowService } from "../../application/services/ConversationFlowService";
import { WhatsAppService } from "../../application/services/WhatsAppService";
import axios from "axios";
import { ButtonRepository } from "../../infraestructure/database/repositorys/ButtonRepository";
import { EmbeddingService } from "../../infraestructure/openai/EmbeddingService";
import { SequelizeRagRepository } from "../../infraestructure/database/repositorys/SequelizeRagRepository";
import { AskRagUseCase } from "./AskRagUseCase";

export class ProcessIncomingMessage {
  constructor(
    private flow: ConversationFlowService,
    private buttonsRepo: ButtonRepository,
    private whatsapp: WhatsAppService
  ) {}
  
  async execute(from: string, msg: any) {
    const step = await this.flow.getStep(from);
    const buttonId = msg.buttonId;

    const embeddingService = new EmbeddingService();
    const ragRepository = new SequelizeRagRepository();
      const useCaseQuery  =  new AskRagUseCase(ragRepository, embeddingService);
    // STEP 1 – Entrada
    if (step === 0) {
      const buttons = await this.buttonsRepo.getByStep(1);
      await this.whatsapp.sendButtons(
        from,
        "👋 Bienvenido a *Pymedesk Soporte*",
        buttons
      );
      await this.flow.setStep(from, 1);
      return;
    }

    // STEP 2 – Cliente Pymedesk
    if (step === 1 && buttonId === "CLIENTE") {
      const buttons = await this.buttonsRepo.getByStep(2);
      await this.whatsapp.sendButtons(
        from,
        "¿Cómo podemos ayudarte?",
        buttons
      );
      await this.flow.setStep(from, 2);
      return;
    }

    // STEP 3 – Interesado
    if (step === 1 && buttonId === "INTERESADO") {
      const buttons = await this.buttonsRepo.getByStep(3);
      await this.whatsapp.sendButtons(
        from,
        "¡Gracias por tu interés en Pymedesk!",
        buttons
      );
      await this.flow.setStep(from, 3);
      return;
    }

    // IA Cliente
    if (step === 2 && buttonId === "IA_CLIENTE") {
    //   await axios.post("https://micro-ia/pregunta", {
    //     phone: from
    //   });
      await this.whatsapp.sendText(from, "🤖 Puedes escribir tu pregunta");
      return;
    }

    // IA Interesado
    if (step === 3 && buttonId === "IA_INTERESADO") {
    
      await this.whatsapp.sendText(from, "🤖 Escríbenos tu duda");
      return;
    }
   if (step ==3 || step ==2 &&  msg.type ==="text"){
      const answer = await useCaseQuery.execute(msg.text);
      await this.whatsapp.sendText(from, answer 
        + "\n\nSi deseas más ayuda, escribe tu pregunta de fin para finalizar interacción.");
        
    }
    if (msg.type ==="text" && msg.text.toLowerCase().includes("fin")){
      await this.flow.reset(from);
      await this.whatsapp.sendText(from, "✅ La conversación ha finalizado. ¡Gracias por contactarnos!");
    }

    // WhatsApp Comercial
    if (buttonId === "WHATSAPP_COMERCIAL") {
      await this.whatsapp.sendText(
        from,
        "📞 Contacta a nuestro comercial:\nhttps://wa.me/573001112233?text=Estoy%20interesado%20en%20Pymedesk"
      );
      await this.flow.reset(from);
    }
  }
}
