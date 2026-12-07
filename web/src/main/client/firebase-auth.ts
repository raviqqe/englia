import { FirebaseAuthenticationController } from "@dictionary/application/infrastructure";
import { firebaseApp } from "./firebase-app.js";

export const firebaseAuth =
  FirebaseAuthenticationController.buildAuth(firebaseApp);
