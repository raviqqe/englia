import { ICurrentUserRepository } from "@/infrastructure/current-user-repository";
import { FirestoreCurrentUserRepository } from "@/infrastructure/firebase/firestore-current-user-repository";
import { firebaseApp } from "./firebase-app";

export const currentUserRepository: ICurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp);
