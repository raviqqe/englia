import type { NextApiRequest, NextApiResponse } from "next";
import { initializeServerApplication } from "@/server";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<null>
): Promise<void> => {
  const application = await initializeServerApplication();
  const { token } = request.body as { token: string };

  await application.googlePlayPurchaseManager.acknowledgeSubscription(token);

  response.json(null);
};
