// domain/entities/FirestoreRawDocument.ts
export interface FirestoreRawDocument {
    id: string;
    collection: string;
    title: string;
    content: string;
    metadata?: any;
  }
  export const faqMapper = (data: any, id: string) => ({
    id,
    collection: "faqs",
    title: data.question ?? "FAQ",
    content: `${data.question}\n\n${data.answer}`,
    metadata: {
      type: "faq"
    }
  });
  export const supportSectionMapper = (data: any, id: string) => ({
    id,
    collection: "supportSections",
    title: data.title ?? id,
    content: data.description ?? "",
    metadata: {
      type: "support"
    }
  });
  export const guideMapper = (data: any, id: string) => ({
    id,
    collection: "guide",
    title: data.title ?? id,
    content: data.content ?? "",
    metadata: {
      type: "guide"
    }
  });
  