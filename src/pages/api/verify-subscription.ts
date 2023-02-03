import { google } from "googleapis";
import type { NextApiRequest, NextApiResponse } from "next";
import configuration from "@/configuration.json";
import { initializeServerApplication, IServerApplication } from "@/index";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<boolean>
): Promise<void> => {
  const application = await initializeServerApplication();

  response.json(
    await verifySubscription(
      application,
      (request.body as { token: string }).token
    )
  );
};

// https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
const verifySubscription = async (
  application: IServerApplication,
  token: string
): Promise<boolean> => {
  const { data: purchase } = await google
    .androidpublisher("v3")
    .purchases.subscriptionsv2.get({
      packageName: configuration.digitalGoods.googlePlay.packageName,
      token,
    });

  // TODO Save a token in Firestore.
  // TODO Remove an old linkedPurchaseToken if any.

  if (purchase.subscriptionState !== "SUBSCRIPTION_STATE_ACTIVE") {
    application.errorRepoter.report(
      new Error(
        `Unexpected subscription state: ${String(purchase.subscriptionState)}`
      )
    );

    return false;
  } else if (
    purchase.acknowledgementState !== "ACKNOWLEDGEMENT_STATE_PENDING"
  ) {
    application.errorRepoter.report(
      new Error(
        `Unexpected acknowledgement state: ${String(
          purchase.acknowledgementState
        )}`
      )
    );

    return false;
  }

  return true;
};
