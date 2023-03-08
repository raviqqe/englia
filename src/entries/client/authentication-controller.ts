import { firebaseApp } from "./firebase-app";
import { FirebaseAuthenticationController } from "@/infrastructure/firebase/firebase-authentication-controller";

export const authenticationController =
  await FirebaseAuthenticationController.build(firebaseApp);
