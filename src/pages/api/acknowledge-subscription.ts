import type { NextApiRequest, NextApiResponse } from "next";
import { initializeServerApplication } from "@/index";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<null>
): Promise<void> => {
  const application = await initializeServerApplication();
  const { itemId, token } = request.body as { itemId: string; token: string };

  await application.googlePlayPurchaseManager.acknowledgeSubscription(
    itemId,
    token
  );

  response.json(null);
};
