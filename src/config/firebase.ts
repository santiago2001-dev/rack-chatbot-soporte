// src/config/firebase.ts
import admin from "firebase-admin";
import serviceAccount from "./supportpymedesk-firebase-adminsdk-ysfzl-ccad721781.json"; // Ruta al archivo JSON

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.cert(serviceAccount as admin.ServiceAccount)
  });
}

export const firestore = admin.firestore();