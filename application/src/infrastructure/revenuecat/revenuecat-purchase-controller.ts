import type { Package, Purchases } from "@revenuecat/purchases-js";
import type { AuthenticationController } from "../authentication-controller.js";
import type { Price, PurchaseController } from "../purchase-controller.js";

export class RevenuecatPurchaseController implements PurchaseController {
  readonly #apiKey: string;
  readonly #authenticationController: AuthenticationController;
  #userId: string | null = null;

  constructor(
    apiKey: string,
    authenticationController: AuthenticationController,
  ) {
    this.#apiKey = apiKey;
    this.#authenticationController = authenticationController;
  }

  async purchaseSubscription(): Promise<void> {
    const rcPackage = await this.#getPackage();

    if (rcPackage) {
      await (await this.#getPurchases())?.purchase({ rcPackage });
    }
  }

  async cancelSubscription(): Promise<void> {
    const info = await (await this.#getPurchases())?.getCustomerInfo();

    if (info?.managementURL) {
      window.open(info.managementURL, "_blank");
    }
  }

  async getPrice(): Promise<Price | null> {
    const price = (await this.#getPackage())?.webBillingProduct?.price;

    return price
      ? {
          currency: price.currency.toLowerCase(),
          value: price.amountMicros / 1_000_000,
        }
      : null;
  }

  async isSubscriptionPurchased(): Promise<boolean> {
    return !!(await (await this.#getPurchases())?.getCustomerInfo())
      ?.activeSubscriptions.size;
  }

  async isAvailable(): Promise<boolean> {
    const isPwa = window.matchMedia("(display-mode: standalone)").matches;
    return !isPwa && !!(await this.#getPackage());
  }

  async #getPackage(): Promise<Package | null> {
    const offerings = await (await this.#getPurchases())?.getOfferings();
    return offerings?.current?.monthly ?? null;
  }

  async #getPurchases(): Promise<Purchases | null> {
    // The SDK generates random values on module evaluation, which Cloudflare
    // Workers disallow outside of request handlers during server rendering.
    const { Purchases } = await import("@revenuecat/purchases-js");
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
