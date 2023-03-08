import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller";
import { IPurchaseController } from "@/infrastructure/purchase-controller";
import configuration from "@/configuration.json";
import { internalApiClient } from "./internal-api-client";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller";
import { errorReporter } from "./error-reporter";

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
