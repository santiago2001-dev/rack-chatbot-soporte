// application/services/WhatsAppService.ts
import axios from "axios";
import { env } from "../../config/env";

export class WhatsAppService {
    async sendButtons(to: string, text: string, buttons: any[]) {
        try {
          const payload = {
            messaging_product: "whatsapp",
            to,
            type: "interactive",
            interactive: {
              type: "button",
              body: { text },
              action: {
                buttons: buttons.map(b => ({
                  type: "reply",
                  reply: {
                    id: String(b.buttonId),
                    title: String(b.title).substring(0, 20) // ← CLAVE
                  }
                }))
              }
            }
          };
      
          console.log("WhatsApp payload:", JSON.stringify(payload, null, 2));
      
          return await axios.post(
            `${env.meta.url}/${env.meta.phoneNumberId}/messages`,
            payload,
            {
              headers: {
                Authorization: `Bearer ${env.meta.token}`,
                "Content-Type": "application/json"
              }
            }
          );
      
        } catch (error: any) {
          if (error.response) {
            console.error("Meta error:", JSON.stringify(error.response.data, null, 2));
          } else {
            console.error("Error:", error.message);
          }
          throw error;
        }
      }
      

  async sendText(to: string, text: string) {
    return axios.post(
      `${env.meta.url}/${env.meta.phoneNumberId}/messages`,
      {
        messaging_product: "whatsapp",
        to,
        text: { body: text }
      },
      { headers: { Authorization: `Bearer ${env.meta.token}`,
      "Content-Type": "application/json" } }
    );
  }
}
