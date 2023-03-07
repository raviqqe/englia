import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository";
import { IUserRepository } from "@/infrastructure/user-repository";
import { firebaseApp } from "./firebase-app";

export const userRepository: IUserRepository = new FirestoreUserRepository(
  firebaseApp
);
