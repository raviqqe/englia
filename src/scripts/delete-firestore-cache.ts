import { getFirestore } from "firebase-admin/firestore";
import { firebaseApp } from "@/main/server.js";

const collectionName = "wiktionary";
const firestore = getFirestore(firebaseApp);

while (true) {
  for (const document of (
    await firestore.collection(collectionName).limit(10).get()
  ).docs) {
    console.log({ id: document.id });
    await document.ref.delete();
  }
}
