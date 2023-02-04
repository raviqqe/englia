import { androidpublisher_v3, google } from "googleapis";
import { IErrorReporter } from "./error-reporter";
import configuration from "@/configuration.json";

const activeSubscriptionState = "SUBSCRIPTION_STATE_ACTIVE";
const pendingSubscriptionState = "SUBSCRIPTION_STATE_PENDING"; // used for cash payment
const pendingAcknowledgementState = "ACKNOWLEDGEMENT_STATE_PENDING";

export class GooglePlayPurchaseManager {
  private readonly client: androidpublisher_v3.Androidpublisher;

  constructor(apiKey: string, private readonly errorReporter: IErrorReporter) {
    this.client = google.androidpublisher({ auth: apiKey, version: "v3" });
  }

  // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
  public async verifySubscription(token: string): Promise<boolean> {
    const purchase = await this.getPurchase(token);

    // TODO Save a token in Firestore.
    // TODO Remove an old linkedPurchaseToken if any.
    // Is supporting subscription upgrade and downgrade flows necessary?

    if (
      ![activeSubscriptionState, pendingSubscriptionState].includes(
        purchase.subscriptionState ?? ""
      )
    ) {
      this.errorReporter.report(
        new Error(
          `Unexpected subscription state: ${String(purchase.subscriptionState)}`
        )
      );

      return false;
    } else if (purchase.acknowledgementState !== pendingAcknowledgementState) {
      this.errorReporter.report(
        new Error(
          `Unexpected acknowledgement state: ${String(
            purchase.acknowledgementState
          )}`
        )
      );

      return false;
    }

    // TODO Save a subscription in Firestore.

    return true;
  }

  public async acknowledgeSubscription(token: string): Promise<void> {
    const purchase = await this.getPurchase(token);

    if (
      purchase.subscriptionState !== activeSubscriptionState ||
      purchase.acknowledgementState !== pendingAcknowledgementState
    ) {
      return;
    }

    await this.client.purchases.subscriptions.acknowledge({
      packageName: configuration.digitalGoods.googlePlay.packageName,
      subscriptionId: configuration.digitalGoods.googlePlay.subscriptionItemId,
      token,
    });
  }

  private async getPurchase(token: string) {
    // spell-checker: disable-next-line
    const { data: purchase } = await this.client.purchases.subscriptionsv2.get({
      packageName: configuration.digitalGoods.googlePlay.packageName,
      token,
    });

    return purchase;
  }
}
