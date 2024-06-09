import { clientApiClient } from "./client-api-client.js";
import { errorReporter } from "./error-reporter.js";
import configuration from "@/configuration.json";
import { BrowserPurchaseController } from "@/infrastructure/browser-purchase-controller.js";
import { GooglePlayPurchaseCancellationController } from "@/infrastructure/google-play-purchase-cancellation-controller.js";
import { type PurchaseController } from "@/infrastructure/purchase-controller.js";

export const purchaseController: PurchaseController =
  new BrowserPurchaseController(
    configuration.googlePlay.serviceUrl,
    configuration.googlePlay.subscriptionId,
    clientApiClient,
    new GooglePlayPurchaseCancellationController(
      configuration.googlePlay.packageName,
      configuration.googlePlay.subscriptionId,
    ),
    errorReporter,
  );
