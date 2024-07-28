import * as configuration from "@dictionary/application/configuration";
import { FirebaseInitializer } from "@dictionary/application/infrastructure";

export const firebaseApp = new FirebaseInitializer(
  configuration.firebase.app,
).initialize();
