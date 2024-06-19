import { errorReporter } from "./edge/error-reporter.js";
import configuration from "@/configuration.json";
import { FirebaseAdminInitializer } from "@dictionary/application/infrastructure";
import { FirestoreSubscriptionRepository } from "@dictionary/application/infrastructure";
import { FirestoreUserRepository } from "@dictionary/application/infrastructure";
import { GooglePlayPurchaseManager } from "@dictionary/application/infrastructure";
import { GoogleServiceAccountInitializer } from "@dictionary/application/infrastructure";
import { HttpRequestAuthorizer } from "@dictionary/application/infrastructure";
import { type SubscriptionRepository } from "@dictionary/application/infrastructure";
import { type UserRepository } from "@dictionary/application/infrastructure";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const serviceAccountInitializer = new GoogleServiceAccountInitializer();

const googlePlayDeveloperApiKeyPath =
  await serviceAccountInitializer.initialize(googlePlayDeveloperApiKeyName);
const firebaseKeyPath =
  await serviceAccountInitializer.initialize(firebaseKeyName);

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
