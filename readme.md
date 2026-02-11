# ChatbotMeta

Este proyecto es un chatbot desarrollado con Node.js, TypeScript y Express. Utiliza servicios como Firebase, OpenAI y PostgreSQL para manejar datos y responder preguntas de manera inteligente.

## Requisitos

- Node.js (v16 o superior)
- PostgreSQL
- Cuenta de Meta para configurar el webhook
- Cuenta de Firebase para el servicio Firestore
- Cuenta de Azure OpenAI para embeddings y chat

## Instalación

1. **Clona el repositorio**:

   ```bash
   git clone <URL_DEL_REPOSITORIO_QUE_SALGA_EN_BITBUKET>
   cd chatbotmeta

2. **instala depdencias**:
     ```bash
    npm i 

3. **abre una terminal nueva en la raiz del proyecto y corre , para compilar el pryecto (tener instalado typescrirpt )**:
     ```bash
    tsc  --watch

4. **correr servidor**:
     ```bash.
   node dist/app.js

5. **Exponer el servidor con ngrok Ejecuta ngrok para exponer el puerto del servidor (por defecto, 3000)**:
      ```bash.
    ngrok http 3000 



**Endpoints**
**Webhook de WhatsApp**
URL: /api/webhook
Métodos: POST, GET
**Soporte AI**
Importar FAQs: /api/support-ai/import-faqs (POST)
Consultar FAQs: /api/support-ai/query-faq (POST)
Estructura del Proyecto# rack-chatbot-soporte
# rack-chatbot-soporte
