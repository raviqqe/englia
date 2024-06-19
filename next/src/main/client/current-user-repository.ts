import { type CurrentUserRepository } from "@dictionary/application/infrastructure";
import { FirestoreCurrentUserRepository } from "@dictionary/application/infrastructure";
import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";

export const currentUserRepository: CurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);
