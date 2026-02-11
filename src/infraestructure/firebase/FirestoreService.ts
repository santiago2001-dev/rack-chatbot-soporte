// infrastructure/firebase/FirestoreService.ts
import { firestore } from "../../config/firebase";
import { FirestoreRawDocument } from "../../domain/entities/FireStoreFaqDoc";

export class FirestoreService {

  async getCollection(
    collectionName: string,
    mapper: (data: any, id: string) => FirestoreRawDocument
  ): Promise<FirestoreRawDocument[]> {

    const snapshot = await firestore.collection(collectionName).get();

    return snapshot.docs.map(doc =>
      mapper(doc.data(), doc.id)
    );
  }
}
