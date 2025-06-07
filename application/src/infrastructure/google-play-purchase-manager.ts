import {
  androidpublisher,
  type androidpublisher_v3,
  auth,
} from "@googleapis/androidpublisher";
import { enum_, nullable, parse } from "valibot";
import { type ErrorReporter } from "./error-reporter.js";

enum SubscriptionState {
  Active = "SUBSCRIPTION_STATE_ACTIVE",
  Cancelled = "SUBSCRIPTION_STATE_CANCELED",
  Expired = "SUBSCRIPTION_STATE_EXPIRED",
  InGracePeriod = "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
  OnHold = "SUBSCRIPTION_STATE_ON_HOLD",
  Paused = "SUBSCRIPTION_STATE_PAUSED",
  Pending = "SUBSCRIPTION_STATE_PENDING", // used for cash payment
  Unspecified = "SUBSCRIPTION_STATE_UNSPECIFIED",
}

const subscriptionStateSchema = enum_(SubscriptionState);

const acknowledgedAcknowledgeState = "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED";
const pendingAcknowledgeState = "ACKNOWLEDGEMENT_STATE_PENDING";

export class GooglePlayPurchaseManager {
  private readonly errorReporter: ErrorReporter;
  private readonly packageName: string;
  private readonly subscriptionId: string;
  private readonly client: androidpublisher_v3.Androidpublisher;

  constructor(
    errorReporter: ErrorReporter,
    packageName: string,
    subscriptionId: string,
    keyFile?: string,
  ) {
    this.errorReporter = errorReporter;
    this.packageName = packageName;
    this.subscriptionId = subscriptionId;
    this.client = androidpublisher({
      auth: new auth.GoogleAuth({
        keyFile,
        scopes: ["https://www.googleapis.com/auth/androidpublisher"],
      }),
      version: "v3",
    });
  }

  // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
  public async verifySubscription(token: string): Promise<boolean> {
    const purchase = await this.getPurchase(token);

    if (!this.isSubscriptionStateValid(purchase)) {
      await this.errorReporter.report(
        new Error(
          `Unexpected subscription state: ${String(
            purchase.subscriptionState,
          )}`,
        ),
      );

      return false;
    } else if (purchase.acknowledgementState !== pendingAcknowledgeState) {
      await this.errorReporter.report(
        new Error(
          `Unexpected acknowledgement state: ${String(
            purchase.acknowledgementState,
          )}`,
        ),
      );

      return false;
    }

    return true;
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    const purchase = await this.getPurchase(token);

    if (
      purchase.subscriptionState !== SubscriptionState.Active ||
      purchase.acknowledgementState !== pendingAcknowledgeState
    ) {
      return;
    }

    await this.client.purchases.subscriptions.acknowledge({
      packageName: this.packageName,
      subscriptionId: this.subscriptionId,
      token,
    });
  }

  public async getSubscriptionStatus(token: string): Promise<boolean> {
    const purchase = await this.getPurchase(token);

    return (
      this.isSubscriptionStateValid(purchase) &&
      purchase.acknowledgementState === acknowledgedAcknowledgeState
    );
  }

  private isSubscriptionStateValid(
    purchase: androidpublisher_v3.Schema$SubscriptionPurchaseV2,
  ): boolean {
    const state = parse(
      nullable(subscriptionStateSchema),
      purchase.subscriptionState,
    );

    return (
      !!state &&
      [
        SubscriptionState.Active,
        SubscriptionState.InGracePeriod,
        SubscriptionState.Pending,
      ].includes(state)
    );
  }

  private async getPurchase(
    token: string,
  ): Promise<androidpublisher_v3.Schema$SubscriptionPurchaseV2> {
    // spell-checker: disable-next-line
    const { data: purchase } = await this.client.purchases.subscriptionsv2.get({
      packageName: this.packageName,
      token,
    });

    return purchase;
  }
}
