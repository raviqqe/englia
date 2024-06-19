import { firebaseApp } from "./firebase-app.js";
import { FirebaseAuthenticationController } from "@dictionary/application/infrastructure";

export const firebaseAuth =
  FirebaseAuthenticationController.buildAuth(firebaseApp);
