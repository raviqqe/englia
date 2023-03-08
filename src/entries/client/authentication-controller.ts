import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller";
import { firebaseApp } from "./firebase-app";

export const authenticationController = new FirebaseAuthenticationController(
  firebaseApp
);
