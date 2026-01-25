import { Purchases } from "@revenuecat/purchases-js";
import { revenuecatApiKey } from "~/environment/edge.js";

// Keep a single shared instance; purchases-js itself is singleton-ish via Purchases.getSharedInstance().
let configuredForUserId: string | null = null;

export const getPurchases = (appUserId: string): Purchases => {
  if (!Purchases.isConfigured() || configuredForUserId !== appUserId) {
    Purchases.configure({ apiKey: revenuecatApiKey, appUserId });
    configuredForUserId = appUserId;
  }

  return Purchases.getSharedInstance();
};
