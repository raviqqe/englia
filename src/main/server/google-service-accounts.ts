import { GoogleServiceAccountInitializer } from "@/infrastructure/google-service-account-initializer";

const googlePlayDeveloperApiKeyName =
  "GOOGLE_PLAY_DEVELOPER_API_SERVICE_ACCOUNT";
const firebaseKeyName = "FIREBASE_SERVICE_ACCOUNT";

const initializer = new GoogleServiceAccountInitializer();

export const googlePlayDeveloperApiKeyPath = await initializer.initialize(
  googlePlayDeveloperApiKeyName
);
export const firebaseKeyPath = await initializer.initialize(firebaseKeyName);
