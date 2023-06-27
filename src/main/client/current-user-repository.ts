import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import { type CurrentUserRepository } from "@/infrastructure/current-user-repository.js";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository.js";

export const currentUserRepository: CurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);
