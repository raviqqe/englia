import { Purchases } from "@revenuecat/purchases-js";
import { revenueCatApiKey } from "~/environment/edge.js";

// Keep a single shared instance; purchases-js itself is singleton-ish via Purchases.getSharedInstance().
let configuredForUserId: string | null = null;

export const getPurchases = (appUserId: string): Purchases => {
  if (!Purchases.isConfigured() || configuredForUserId !== appUserId) {
    Purchases.configure({ apiKey: revenueCatApiKey, appUserId });
    configuredForUserId = appUserId;
  }

  return Purchases.getSharedInstance();
};
