import type { UserRepository } from "@dictionary/application/infrastructure";
import {
  FirebaseAdminInitializer,
  FirestoreUserRepository,
  GoogleServiceAccountInitializer,
  HttpRequestAuthorizer,
} from "@dictionary/application/infrastructure/node";

const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const serviceAccountInitializer = new GoogleServiceAccountInitializer();

const firebaseKeyPath =
  await serviceAccountInitializer.initialize(firebaseKeyName);

const firebaseApp = new FirebaseAdminInitializer(firebaseKeyPath).initialize();

// Infrastructure

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);

export const userRepository: UserRepository = new FirestoreUserRepository(
  firebaseApp,
);
