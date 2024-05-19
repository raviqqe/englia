import { firebaseApp } from "./firebase-app.js";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller.js";

export const firebaseAuth =
  FirebaseAuthenticationController.buildAuth(firebaseApp);
