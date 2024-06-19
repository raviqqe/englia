import { FirebaseInitializer } from "@dictionary/application/infrastructure";
import configuration from "@dictionary/application/configuration";

export const firebaseApp = new FirebaseInitializer(
  configuration.firebase.app,
).initialize();
