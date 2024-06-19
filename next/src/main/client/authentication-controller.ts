import { firebaseAuth } from "./firebase-auth.js";
import { FirebaseAuthenticationController } from "@dictionary/application/infrastructure";
import { type AuthenticationController } from "@dictionary/application/infrastructure";

export const authenticationController: AuthenticationController =
  new FirebaseAuthenticationController(firebaseAuth);
