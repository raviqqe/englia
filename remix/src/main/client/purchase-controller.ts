import type { PurchaseController } from "@dictionary/application/infrastructure";
import { RevenuecatPurchaseController } from "./revenuecat-purchase-controller.js";

export const purchaseController: PurchaseController =
  new RevenuecatPurchaseController();
