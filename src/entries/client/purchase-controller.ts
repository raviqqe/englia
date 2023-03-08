import { errorReporter } from "./error-reporter";
import { internalApiClient } from "./internal-api-client";
import configuration from "@/configuration.json";
import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller";
import { type IPurchaseController } from "@/infrastructure/purchase-controller";

export const purchaseController: IPurchaseController =
  new BrowserPurchaseController(
    configuration.googlePlay.serviceUrl,
    configuration.googlePlay.subscriptionId,
    internalApiClient,
    new GooglePlayPurchaseCancellationController(
      configuration.googlePlay.packageName,
      configuration.googlePlay.subscriptionId
    ),
    errorReporter
  );
