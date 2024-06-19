import { FirebaseInitializer } from "@dictionary/application/infrastructure";
import configuration from "@/configuration.json";

export const firebaseApp = new FirebaseInitializer(
  configuration.firebase.app,
).initialize();
