import { Purchases } from "@revenuecat/purchases-js";

let configuredForUserId: string | null = null;

export const getPurchases = (apiKey: string, appUserId: string): Purchases => {
  if (!Purchases.isConfigured() || configuredForUserId !== appUserId) {
    Purchases.configure({ apiKey, appUserId });
    configuredForUserId = appUserId;
  }

  return Purchases.getSharedInstance();
};
