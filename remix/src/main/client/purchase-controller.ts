import type { PurchaseController } from "@dictionary/application/infrastructure";
import { RevenueCatPurchaseController } from "./revenuecat-purchase-controller.js";

export const purchaseController: PurchaseController =
  new RevenueCatPurchaseController();
