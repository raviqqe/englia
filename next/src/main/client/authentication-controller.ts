import { FirebaseAuthenticationController } from "@dictionary/application/infrastructure";
import { type AuthenticationController } from "@dictionary/application/infrastructure";
import { firebaseAuth } from "./firebase-auth.js";

export const authenticationController: AuthenticationController =
  new FirebaseAuthenticationController(firebaseAuth);
