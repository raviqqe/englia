import {
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  initializeAuth,
} from "firebase/auth";
import configuration from "@/configuration.json";
import { FirebaseInitializer } from "@/infrastructure/firebase/firebase-initializer";

export const firebaseApp = await new FirebaseInitializer(
  configuration.firebase
).initialize();

export const firebaseAuth = initializeAuth(firebaseApp, {
  persistence: [
    indexedDBLocalPersistence,
    browserLocalPersistence,
    browserSessionPersistence,
  ],
});
