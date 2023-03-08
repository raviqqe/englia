import { firebaseAuth } from "./firebase-app";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller";

export const authenticationController = new FirebaseAuthenticationController(
  firebaseAuth
);
