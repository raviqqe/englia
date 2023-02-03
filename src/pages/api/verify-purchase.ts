import type { NextApiRequest, NextApiResponse } from "next";
import configuration from "@/configuration.json";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<boolean>
): Promise<void> => {
  const itemId = request.body.itemId.toString();
  const purchaseToken = request.body.purchaseToken.toString();

  response.json(await verifySubscription(itemId, purchaseToken));
};

const verifySubscription = async (
  itemId: string,
  purchaseToken: string
): Promise<boolean> => {
  const response = await fetch(
    "https://androidpublisher.googleapis.com/androidpublisher/v3/applications/" +
      configuration.digitalGoods.googlePlay.packageName +
      "/purchases/subscriptions/" +
      itemId +
      "/tokens/" +
      purchaseToken
  );

  return (await response.json()).valid;
};
