import { google } from "googleapis";
import configuration from "@/configuration.json";
import { IErrorReporter } from "./error-reporter";

const activeSubscriptionState = "SUBSCRIPTION_STATE_ACTIVE";
const pendingAcknowledgementState = "ACKNOWLEDGEMENT_STATE_PENDING";

export class GooglePlayPurchaseManager {
  constructor(private readonly errorReporter: IErrorReporter) {}

  // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
  public async verifySubscription(token: string): Promise<boolean> {
    const purchase = await this.getPurchase(token);

    // TODO Save a token in Firestore.
    // TODO Remove an old linkedPurchaseToken if any.

    if (purchase.subscriptionState !== activeSubscriptionState) {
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

    if (purchase.acknowledgementState === pendingAcknowledgementState) {
      return;
    }

    await google.androidpublisher("v3").purchases.subscriptions.acknowledge({
      packageName: configuration.digitalGoods.googlePlay.packageName,
      subscriptionId: configuration.digitalGoods.googlePlay.subscriptionItemId,
      token,
    });
  }

  private async getPurchase(token: string) {
    const { data: purchase } = await google
      .androidpublisher("v3")
      .purchases.subscriptionsv2.get({
        packageName: configuration.digitalGoods.googlePlay.packageName,
        token,
      });

    return purchase;
  }
}
