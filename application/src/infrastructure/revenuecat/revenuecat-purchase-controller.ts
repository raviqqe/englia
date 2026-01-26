import { type Package, Purchases } from "@revenuecat/purchases-js";
import type { AuthenticationController } from "../authentication-controller.js";
import type { Price, PurchaseController } from "../purchase-controller.js";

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

  public async getPrice(): Promise<Price | null> {
    const offerings = await this.#purchases?.getOfferings();
    const product =
      offerings?.current?.monthly?.webBillingProduct ??
      offerings?.current?.availablePackages[0]?.webBillingProduct;

    const price = product?.price;

    return price
      ? {
          currency: price.currency.toLowerCase(),
          value: price.amountMicros / 1_000_000,
        }
      : null;
  }

  public async isSubscriptionPurchased(): Promise<boolean> {
    return (
      ((await this.#purchases?.getCustomerInfo())?.activeSubscriptions.size ??
        0) > 0
    );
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
      this.#userId = id;
    }

    return Purchases.getSharedInstance();
  }
}
