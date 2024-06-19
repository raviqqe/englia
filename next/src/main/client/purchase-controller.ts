import configuration from "@dictionary/application/configuration";
import { BrowserPurchaseController , GooglePlayPurchaseCancellationController } from "@dictionary/application/infrastructure";
import { type PurchaseController } from "@dictionary/application/infrastructure";
import { clientApiClient } from "./client-api-client.js";
import { errorReporter } from "./error-reporter.js";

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
