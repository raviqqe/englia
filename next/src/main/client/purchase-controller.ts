import * as configuration from "@dictionary/application/configuration";
import {
  BrowserPurchaseController,
  GooglePlayPurchaseCancellationController,
  type PurchaseController,
} from "@dictionary/application/infrastructure";
import { errorReporter } from "./error-reporter.js";
import { paymentApiClient } from "./payment-api-client.js";

export const purchaseController: PurchaseController =
  new BrowserPurchaseController(
    configuration.googlePlay.serviceUrl,
    configuration.googlePlay.subscriptionId,
    paymentApiClient,
    new GooglePlayPurchaseCancellationController(
      configuration.googlePlay.packageName,
      configuration.googlePlay.subscriptionId,
    ),
    errorReporter,
  );
