import configuration from "@dictionary/application/configuration";
import {
  type SubscriptionRepository,
  type UserRepository,
} from "@dictionary/application/infrastructure";
import {
  FirebaseAdminInitializer,
  FirestoreSubscriptionRepository,
  FirestoreUserRepository,
  GooglePlayPurchaseManager,
  GoogleServiceAccountInitializer,
  HttpRequestAuthorizer,
} from "@dictionary/application/infrastructure/node";
import { errorReporter } from "./edge/error-reporter.js";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const serviceAccountInitializer = new GoogleServiceAccountInitializer();

const googlePlayDeveloperApiKeyPath =
  await serviceAccountInitializer.initialize(googlePlayDeveloperApiKeyName);
const firebaseKeyPath =
  await serviceAccountInitializer.initialize(firebaseKeyName);

// TODO Move in configuration into this project.
const firebaseApp = new FirebaseAdminInitializer(
  configuration.firebase.app.storageBucket,
  firebaseKeyPath,
).initialize();

// Infrastructure

export const httpRequestAuthorizer = new HttpRequestAuthorizer(firebaseApp);

export const subscriptionRepository: SubscriptionRepository =
  new FirestoreSubscriptionRepository(firebaseApp);

export const userRepository: UserRepository = new FirestoreUserRepository(
  firebaseApp,
);

export const googlePlayPurchaseManager = new GooglePlayPurchaseManager(
  errorReporter,
  configuration.googlePlay.packageName,
  configuration.googlePlay.subscriptionId,
  googlePlayDeveloperApiKeyPath,
);
