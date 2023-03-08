import { firebaseApp, firebaseAuth } from "./firebase-app";
import { type ICurrentUserRepository } from "@/infrastructure/current-user-repository";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository";

export const currentUserRepository: ICurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);
