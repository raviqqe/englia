import { getFirestore } from "firebase-admin/firestore";
import { firebaseApp } from "@/main/server.js";

const [, ,] = process.argv;

const firestore = getFirestore(firebaseApp);

for (const document of firestore.collection("wiktionary").getAllDocuments()) {
  await document.delete();
}
