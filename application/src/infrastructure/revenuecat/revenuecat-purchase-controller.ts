import { type Package, Purchases } from "@revenuecat/purchases-js";
import configuration from "../../configuration.json" with { type: "json" };
import type { AuthenticationController } from "../authentication-controller.js";
import type { Price, PurchaseController } from "../purchase-controller.js";

const defaultPrice: Price = {
  currency: "usd",
  value: configuration.subscription.price,
};

export class RevenuecatPurchaseController implements PurchaseController {
  readonly #apiKey: string;
  readonly #authenticationController: AuthenticationController;
  readonly #openUrl: (url: string) => void;
  #userId: string | null = null;

  public constructor(
    apiKey: string,
    authenticationController: AuthenticationController,
    openUrl: (url: string) => void,
  ) {
    this.#apiKey = apiKey;
    this.#authenticationController = authenticationController;
    this.#openUrl = openUrl;
  }

  private isNotAuthenticatedError(error: unknown): boolean {
    return error instanceof Error && error.message === "User not authenticated";
  }

  public async purchaseSubscription(): Promise<void> {
    const offerings = await this.#purchases?.getOfferings();
    const rcPackage =
      offerings?.current?.monthly ?? offerings?.current?.availablePackages[0];

    if (!rcPackage) {
      throw new Error("No package available");
    }

    // This renders Revenuecat's billing flow; we are not implementing a custom paywall.
    await this.#purchases?.purchase({ rcPackage } as unknown as {
      rcPackage: Package;
    });
  }

  public async cancelSubscription(): Promise<void> {
    const info = await this.#purchases?.getCustomerInfo();

    if (info?.managementURL) {
      this.#openUrl(info.managementURL);
    }
  }

  public async getPrice(): Promise<Price> {
    try {
      const offerings = await this.#purchases?.getOfferings();
      const product =
        offerings?.current?.monthly?.webBillingProduct ??
        offerings?.current?.availablePackages[0]?.webBillingProduct;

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
      return (
        ((await this.#purchases?.getCustomerInfo())?.activeSubscriptions.size ??
          0) > 0
      );
    } catch (error) {
      if (this.isNotAuthenticatedError(error)) {
        return false;
      }

      throw error;
    }
  }

  public async isAvailable(): Promise<boolean> {
    try {
      return !!(await this.#purchases?.getOfferings())?.current
        ?.availablePackages.length;
    } catch {
      return false;
    }
  }

  get #purchases(): Purchases | null {
    const id = this.#authenticationController.getUserId();

    if (!id) {
      return null;
    }

    if (id !== this.#userId) {
      Purchases.configure({ apiKey: this.#apiKey, appUserId: id });
    }

    return Purchases.getSharedInstance();
  }
}
