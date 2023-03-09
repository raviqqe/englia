import { firebaseApp } from "./firebase-app";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository";
import { type IUserRepository } from "@/infrastructure/user-repository";

export const userRepository: IUserRepository = new FirestoreUserRepository(
  firebaseApp
);
