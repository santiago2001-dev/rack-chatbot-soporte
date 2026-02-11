// src/config/env.ts
export const env = {
  port: process.env.PORT || 3000,

  db: {
    host: process.env.DB_HOST!,
    port: Number(process.env.DB_PORT),
    name: process.env.DB_NAME!,
    user: process.env.DB_USER!,
    password: process.env.DB_PASSWORD!,
  },

  meta: {
    url: process.env.META_URL!,
    phoneNumberId: process.env.PHONE_NUMBER_ID!,
    token: process.env.WHATSAPP_TOKEN!,
    verifyToken: process.env.VERIFY_TOKEN!,
  },
  openai_embedding: {
    endpoint: process.env.AZURE_OPENAI_ENDPOINT!,
    apiKey: process.env.AZURE_OPENAI_API_KEY!,
    deployment: process.env.AZURE_OPENAI_DEPLOYMENT_NAME!,
    apiVersion: process.env.AZURE_OPENAI_API_VERSION!,
  },
  openai_chat: {
    apiKey: process.env.AZURE_OPENAI_API_KEY_CHAT_MODEL!,
    model: process.env.OPEN_AI_MODEL!,
    apiVersion: process.env.AZURE_OPENAI_API_VERSION_CHAT_MODEL!,
    roleChat : process.env.AZURE_OPENAI_ROLE_CHAT_MODEL!
  },
};
