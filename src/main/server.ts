import { errorReporter } from "./server/error-reporter.js";
import { textHttpClient } from "./edge/text-http-client.js";
import { WordsOfTheDayLister } from "@/application/words-of-the-day-lister.js";
import configuration from "@/configuration.json";
import { FirebaseAdminInitializer } from "@/infrastructure/firebase/firebase-admin-initializer.js";
import { FirestoreCache } from "@/infrastructure/firebase/firestore-cache.js";
import { FirestoreSubscriptionRepository } from "@/infrastructure/firebase/firestore-subscription-repository.js";
import { FirestoreUserRepository } from "@/infrastructure/firebase/firestore-user-repository.js";
import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager.js";
import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer.js";
import { HttpRequestAuthorizer } from "@/infrastructure/http-request-authorizer.js";
import { JsonCache } from "@/infrastructure/json-cache.js";
import { type SubscriptionRepository } from "@/infrastructure/subscription-repository.js";
import { type UserRepository } from "@/infrastructure/user-repository.js";
import { WiktionaryWordsOfTheDayService } from "@/infrastructure/wiktionary-words-of-the-day-service.js";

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

// Application

export const wordsOfTheDayLister = new WordsOfTheDayLister(
  new WiktionaryWordsOfTheDayService(textHttpClient),
  new JsonCache(new FirestoreCache(firebaseApp, "wordsOfTheDay", 1)),
  errorReporter,
);
