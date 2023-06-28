import { firebaseAuth } from "./firebase-auth.js";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller.js";
import { type AuthenticationController } from "@/infrastructure.js";

export const authenticationController: AuthenticationController =
  new FirebaseAuthenticationController(firebaseAuth);
