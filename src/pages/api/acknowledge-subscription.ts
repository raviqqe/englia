import type { NextApiRequest, NextApiResponse } from "next";
import { initializeServerApplication } from "@/server";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<null>
): Promise<void> => {
  const { httpRequestAuthorizer, googlePlayPurchaseManager } =
    await initializeServerApplication();

  await httpRequestAuthorizer.authorize(request.headers.authorization);

  const { token } = request.body as { token: string };

  await googlePlayPurchaseManager.acknowledgeSubscription(token);

  response.json(null);
};
