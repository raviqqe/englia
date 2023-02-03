import type { NextApiRequest, NextApiResponse } from "next";
import configuration from "@/configuration.json";
import { google } from "googleapis";
import * as Sentry from "@sentry/nextjs";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<boolean>
): Promise<void> => {
  try {
    await verifySubscription(request.body.token.toString());
    response.json(true);
  } catch (error) {
    Sentry.captureException(error);
    response.json(false);
  }
};

// https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
const verifySubscription = async (token: string): Promise<void> => {
  const { data: purchase } = await google
    .androidpublisher("v3")
    .purchases.subscriptionsv2.get({
      packageName: configuration.digitalGoods.googlePlay.packageName,
      token,
    });

  // TODO Remove an old linkedPurchaseToken if any.

  if (purchase.subscriptionState !== "SUBSCRIPTION_STATE_ACTIVE") {
    throw new Error(
      `Unexpected subscription state: ${purchase.subscriptionState}`
    );
  } else if (
    purchase.acknowledgementState !== "ACKNOWLEDGEMENT_STATE_PENDING"
  ) {
    throw new Error(
      `Unexpected acknowledgement state: ${purchase.acknowledgementState}`
    );
  }
};
