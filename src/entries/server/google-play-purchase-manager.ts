import { GooglePlayPurchaseManager } from "@/infrastructure/google-play-purchase-manager";
import configuration from "@/configuration.json";
import { googlePlayDeveloperApiKeyPath } from "./google-service-accounts";
import { errorReporter } from "./error-reporter";

export const googlePlayPurchaseManager = await GooglePlayPurchaseManager.build(
  errorReporter,
  configuration.googlePlay.packageName,
  configuration.googlePlay.subscriptionId,
  googlePlayDeveloperApiKeyPath
);
