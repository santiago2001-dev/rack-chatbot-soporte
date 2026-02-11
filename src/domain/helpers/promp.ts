// application/utils/prompt.ts
export function buildPrompt(context: string, question: string): string {
    return `
  Eres un asistente de soporte experto.
  Responde SOLO usando la información del contexto.
  Si no sabes la respuesta, di: "No tengo esa información".
  
  Contexto:
  ${context}
  
  Pregunta:
  ${question}
  
  Respuesta:
  `;
  }
  