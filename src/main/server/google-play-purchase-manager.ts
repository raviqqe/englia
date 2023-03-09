import { errorReporter } from "./error-reporter";
import { googlePlayDeveloperApiKeyPath } from "./google-service-accounts";
import configuration from "@/configuration.json";
import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager";

export const googlePlayPurchaseManager = await GooglePlayPurchaseManager.build(
  errorReporter,
  configuration.googlePlay.packageName,
  configuration.googlePlay.subscriptionId,
  googlePlayDeveloperApiKeyPath
);
