import { Purchases, type Package } from "@revenuecat/purchases-js";
import configuration from "../../configuration.json" with { type: "json" };
import type { AuthenticationController } from "../authentication-controller.js";
import type { Price, PurchaseController } from "../purchase-controller.js";

let configuredForUserId: string | null = null;

const getPurchases = (apiKey: string, appUserId: string): Purchases => {
  if (!Purchases.isConfigured() || configuredForUserId !== appUserId) {
    Purchases.configure({ apiKey, appUserId });
    configuredForUserId = appUserId;
  }

  return Purchases.getSharedInstance();
};

const defaultPrice: Price = {
  currency: "usd",
  value: configuration.subscription.price,
};

export class RevenuecatPurchaseController implements PurchaseController {
  private readonly apiKey: string;
  private readonly authenticationController: AuthenticationController;
  private readonly openUrl: (url: string) => void;

  public constructor(
    apiKey: string,
    authenticationController: AuthenticationController,
    openUrl: (url: string) => void,
  ) {
    this.apiKey = apiKey;
    this.authenticationController = authenticationController;
    this.openUrl = openUrl;
  }

  private get purchases() {
    const uid = this.authenticationController.getUserId();

    if (!uid) {
      throw new Error("User not authenticated");
    }

    return getPurchases(this.apiKey, uid);
  }

  private isNotAuthenticatedError(error: unknown): boolean {
    return error instanceof Error && error.message === "User not authenticated";
  }

  public async purchaseSubscription(): Promise<void> {
    const offering = (await this.purchases.getOfferings()).current;
    const rcPackage = offering?.monthly ?? offering?.availablePackages[0];

    if (!rcPackage) {
      throw new Error("No Revenuecat packages available");
    }

    // This renders Revenuecat's billing flow; we are not implementing a custom paywall.
    await this.purchases.purchase({ rcPackage } as unknown as {
      rcPackage: Package;
    });
  }

  public async cancelSubscription(): Promise<void> {
    const { managementURL } = await this.purchases.getCustomerInfo();

    if (managementURL) {
      this.openUrl(managementURL);
    }
  }

  public async getPrice(): Promise<Price> {
    try {
      const offering = (await this.purchases.getOfferings()).current;
      const product =
        offering?.monthly?.webBillingProduct ??
        offering?.availablePackages[0]?.webBillingProduct;

      const price = product?.price;

      if (!price) {
        return defaultPrice;
      }

      return {
        currency: price.currency.toLowerCase(),
        value: price.amount / 100,
      };
    } catch {
      return defaultPrice;
    }
  }

  public async isSubscriptionPurchased(): Promise<boolean> {
    try {
      const info = await this.purchases.getCustomerInfo();

      return info.activeSubscriptions.size > 0;
    } catch (error) {
      if (this.isNotAuthenticatedError(error)) {
        return false;
      }

      throw error;
    }
  }

  public async isAvailable(): Promise<boolean> {
    try {
      const uid = this.authenticationController.getUserId();

      if (!uid) {
        return false;
      }

      const offering = (await getPurchases(this.apiKey, uid).getOfferings())
        .current;

      return !!offering?.availablePackages.length;
    } catch {
      return false;
    }
  }
}
