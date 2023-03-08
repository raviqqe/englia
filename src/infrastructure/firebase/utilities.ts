import { FirebaseApp } from "firebase/app";
import {
  indexedDBLocalPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  initializeAuth,
  type Auth,
} from "firebase/auth";

export const initializeFirebaseAuth = (app: FirebaseApp): Auth =>
  initializeAuth(app, {
    persistence: [
      indexedDBLocalPersistence,
      browserLocalPersistence,
      browserSessionPersistence,
    ],
  });
