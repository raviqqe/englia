import { getFirestore } from "firebase-admin/firestore";
import { firebaseApp } from "@/main/server.js";

const collectionName = "wiktionary";
const firestore = getFirestore(firebaseApp);

for (const document of await firestore
  .collection(collectionName)
  .listDocuments()) {
  await document.delete();
}
