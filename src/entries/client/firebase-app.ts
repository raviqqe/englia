import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer";
import configuration from "@/configuration.json";

export const firebaseApp = await new FirebaseInitializer(
  configuration.firebase
).initialize();
