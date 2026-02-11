// application/services/ConversationFlowService.ts

import storage from "../../infraestructure/persistence/conversationStore";

export class ConversationFlowService {
  async getStep(user: string): Promise<number> {
    const state = await storage .getItem(user);
    return state?.step ?? 0;
  }

  async setStep(user: string, step: number) {
    await storage.setItem(user, { step });
  }

  async reset(user: string) {
    await storage.removeItem(user);
  }
}
