import configuration from "@dictionary/application/configuration";
import type { Price, PurchaseController } from "@dictionary/application/infrastructure";
import type { Package } from "@revenuecat/purchases-js";
import { authenticationController } from "./authentication-controller.js";
import { getPurchases } from "./revenuecat.js";

const defaultPrice: Price = {
  currency: "usd",
  value: configuration.subscription.price,
};

export class RevenuecatPurchaseController implements PurchaseController {
  private get purchases() {
    const uid = authenticationController.getUserId();

    if (!uid) {
      throw new Error("User not authenticated");
    }

    return getPurchases(uid);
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
      window.open(managementURL, "_blank");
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

      return { currency: price.currency.toLowerCase(), value: price.amount / 100 };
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
      const uid = authenticationController.getUserId();

      if (!uid) {
        return false;
      }

      const offering = (await getPurchases(uid).getOfferings()).current;

      return !!(offering?.availablePackages.length);
    } catch {
      return false;
    }
  }
}
