import type { PurchaseController } from "@dictionary/application/infrastructure";
import { RevenuecatPurchaseController } from "@dictionary/application/infrastructure";
import { revenuecatApiKey } from "~/environment/edge.js";
import { authenticationController } from "./authentication-controller.js";

export const purchaseController: PurchaseController = new RevenuecatPurchaseController(
  revenuecatApiKey,
  authenticationController,
  (url) => window.open(url, "_blank"),
);
