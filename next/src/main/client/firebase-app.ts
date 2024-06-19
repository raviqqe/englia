import configuration from "@/configuration.json";
import { FirebaseInitializer } from "@dictionary/application/infrastructure";

export const firebaseApp = new FirebaseInitializer(
  configuration.firebase.app,
).initialize();
