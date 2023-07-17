import { type androidpublisher_v3, GoogleApis, Auth } from "googleapis";
import { type ErrorReporter } from "./error-reporter.js";

enum SubscriptionState {
  Active = "SUBSCRIPTION_STATE_ACTIVE",
  InGracePeriod = "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
  Pending = "SUBSCRIPTION_STATE_PENDING", // used for cash payment
}

enum AcknowledgeState {
  Pending = "ACKNOWLEDGEMENT_STATE_PENDING",
  Acknowledged = "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED",
}

export class GooglePlayPurchaseManager {
  private readonly client: androidpublisher_v3.Androidpublisher;

  private constructor(
    private readonly packageName: string,
    private readonly subscriptionId: string,
    google: GoogleApis,
    private readonly errorReporter: ErrorReporter,
  ) {
    this.client = google.androidpublisher("v3");
  }

  public static async build(
    errorReporter: ErrorReporter,
    packageName: string,
    subscriptionId: string,
    keyFile?: string,
  ): Promise<GooglePlayPurchaseManager> {
    return new GooglePlayPurchaseManager(
      packageName,
      subscriptionId,
      new GoogleApis({
        auth: await new Auth.GoogleAuth({
          keyFile,
          scopes: ["https://www.googleapis.com/auth/androidpublisher"],
        }).getClient(),
      }),
      errorReporter,
    );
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
    } else if (purchase.acknowledgementState !== AcknowledgeState.Pending) {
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
      purchase.acknowledgementState !== AcknowledgeState.Pending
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
      purchase.acknowledgementState === AcknowledgeState.Acknowledged
    );
  }

  private isSubscriptionStateValid(
    purchase: androidpublisher_v3.Schema$SubscriptionPurchaseV2,
  ): boolean {
    // TODO Validate a subscription state string with Zod.
    return [
      SubscriptionState.Active,
      SubscriptionState.InGracePeriod,
      SubscriptionState.Pending,
    ].includes(purchase.subscriptionState as SubscriptionState);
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
