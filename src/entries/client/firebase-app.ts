import configuration from "@/configuration.json";
import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer";

export const firebaseApp = await new FirebaseInitializer(
  configuration.firebase
).initialize();
