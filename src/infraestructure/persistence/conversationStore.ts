// infrastructure/persistence/conversationStore.ts
import storage from "node-persist";

async function initializeStorage() {
  await storage.init({
    dir: "conversation-store",
    ttl: false
  });
}

initializeStorage();

export default storage;
