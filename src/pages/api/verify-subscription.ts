import { google } from "googleapis";
import type { NextApiRequest, NextApiResponse } from "next";
import configuration from "@/configuration.json";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<null>
): Promise<void> => {
  await verifySubscription((request.body as { token: string }).token);

  response.json(null);
};

// https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
const verifySubscription = async (token: string): Promise<void> => {
  const { data: purchase } = await google
    .androidpublisher("v3")
    .purchases.subscriptionsv2.get({
      packageName: configuration.digitalGoods.googlePlay.packageName,
      token,
    });

  // TODO Save a token in Firestore.
  // TODO Remove an old linkedPurchaseToken if any.

  if (purchase.subscriptionState !== "SUBSCRIPTION_STATE_ACTIVE") {
    throw new Error(
      `Unexpected subscription state: ${String(purchase.subscriptionState)}`
    );
  } else if (
    purchase.acknowledgementState !== "ACKNOWLEDGEMENT_STATE_PENDING"
  ) {
    throw new Error(
      `Unexpected acknowledgement state: ${String(
        purchase.acknowledgementState
      )}`
    );
  }
};
