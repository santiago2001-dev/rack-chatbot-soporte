import { ProcessIncomingMessage } from "../../../../domain/usecases/ProcessIncomingMessage";

// interfaces/http/controllers/WebhookController.ts
export class WebhookController {
    constructor(private usecase: ProcessIncomingMessage) {}
  
    async handle(req: any, res: any) {
      
      const msg = req.body.entry[0].changes[0].value.messages?.[0];
      if (!msg) return res.sendStatus(200);

  
      const from = msg.from;
      console.log("Mensaje recibido de:", from);
      console.log("Contenido del mensaje:", msg);
  
      await this.usecase.execute(from, {
        type: msg.type,
        text: msg.text?.body,
        buttonId: msg.interactive?.button_reply?.id
      });
  
      res.sendStatus(200);

    }

    async verify(req: any, res: any) {
        const mode = req.query["hub.mode"];
        const token = req.query["hub.verify_token"];
        const challenge = req.query["hub.challenge"];
    
        if (mode && token) {
            if (mode === "subscribe" && token === process.env.VERIFY_TOKEN) {
            console.log("WEBHOOK_VERIFIED");
            res.status(200).send(challenge);
            } else {
            res.sendStatus(403);
            }
        }
        }
  }
  