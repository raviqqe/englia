import configuration from "@/configuration.json";
import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer.js";

export const firebaseApp = new FirebaseInitializer(
  configuration.firebase.app,
).initialize();
