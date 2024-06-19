import { firebaseApp } from "./firebase-app.js";
import { firebaseAuth } from "./firebase-auth.js";
import { type CurrentUserRepository } from "@dictionary/application/infrastructure";
import { FirestoreCurrentUserRepository } from "@dictionary/application/infrastructure";

export const currentUserRepository: CurrentUserRepository =
  new FirestoreCurrentUserRepository(firebaseApp, firebaseAuth);
