import {
  androidpublisher,
  type androidpublisher_v3,
  auth,
} from "@googleapis/androidpublisher";
import { type InferInput, literal, nullable, parse, union } from "valibot";
import type { ErrorReporter } from "./error-reporter.js";

const subscriptionStateSchema = union([
  literal("SUBSCRIPTION_STATE_ACTIVE"),
  literal("SUBSCRIPTION_STATE_CANCELED"),
  literal("SUBSCRIPTION_STATE_EXPIRED"),
  literal("SUBSCRIPTION_STATE_IN_GRACE_PERIOD"),
  literal("SUBSCRIPTION_STATE_ON_HOLD"),
  literal("SUBSCRIPTION_STATE_PAUSED"),
  literal("SUBSCRIPTION_STATE_PENDING"), // used for cash payment
  literal("SUBSCRIPTION_STATE_UNSPECIFIED"),
]);

type SubscriptionState = InferInput<typeof subscriptionStateSchema>;

const validSubscriptionStates: SubscriptionState[] = [
  "SUBSCRIPTION_STATE_ACTIVE",
  "SUBSCRIPTION_STATE_IN_GRACE_PERIOD",
  "SUBSCRIPTION_STATE_PENDING",
];
const acknowledgedAcknowledgeState = "ACKNOWLEDGEMENT_STATE_ACKNOWLEDGED";
const pendingAcknowledgeState = "ACKNOWLEDGEMENT_STATE_PENDING";

export class GooglePlayPurchaseManager {
  private readonly errorReporter: ErrorReporter;
  private readonly packageName: string;
  private readonly subscriptionId: string;
  private readonly client: androidpublisher_v3.Androidpublisher;

  public constructor(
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
          `Unexpected subscription state: ${String(purchase.subscriptionState)}`,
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
    const subscriptionState = parse(
      nullable(subscriptionStateSchema),
      purchase.subscriptionState,
    );

    if (
      subscriptionState !== "SUBSCRIPTION_STATE_ACTIVE" ||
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

    return !!state && validSubscriptionStates.includes(state);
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
