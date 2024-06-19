import { clientApiClient } from "./client-api-client.js";
import { errorReporter } from "./error-reporter.js";
import configuration from "@/configuration.json";
import { BrowserPurchaseController } from "@dictionary/application/infrastructure";
import { GooglePlayPurchaseCancellationController } from "@dictionary/application/infrastructure";
import { type PurchaseController } from "@dictionary/application/infrastructure";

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
