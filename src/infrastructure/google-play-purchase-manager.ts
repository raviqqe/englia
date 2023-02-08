import { androidpublisher_v3, GoogleApis } from "googleapis";
import { IErrorReporter } from "./error-reporter";

const activeSubscriptionState = "SUBSCRIPTION_STATE_ACTIVE";
const pendingSubscriptionState = "SUBSCRIPTION_STATE_PENDING"; // used for cash payment
const pendingAcknowledgementState = "ACKNOWLEDGEMENT_STATE_PENDING";

export class GooglePlayPurchaseManager {
  private readonly client: androidpublisher_v3.Androidpublisher;

  public static async build(
    packageName: string,
    subscriptionId: string,
    errorReporter: IErrorReporter
  ): Promise<GooglePlayPurchaseManager> {
    const google = new GoogleApis();

    google.options({
      auth: await new google.auth.GoogleAuth({
        scopes: ["https://www.googleapis.com/auth/androidpublisher"],
      }).getClient(),
    });

    return new GooglePlayPurchaseManager(
      packageName,
      subscriptionId,
      google,
      errorReporter
    );
  }

  private constructor(
    private readonly packageName: string,
    private readonly subscriptionId: string,
    google: GoogleApis,
    private readonly errorReporter: IErrorReporter
  ) {
    this.client = google.androidpublisher("v3");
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
      packageName: this.packageName,
      subscriptionId: this.subscriptionId,
      token,
    });
  }

  private async getPurchase(token: string) {
    // spell-checker: disable-next-line
    const { data: purchase } = await this.client.purchases.subscriptionsv2.get({
      packageName: this.packageName,
      token,
    });

    return purchase;
  }
}
