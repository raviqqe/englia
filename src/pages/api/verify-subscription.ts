import type { NextApiRequest, NextApiResponse } from "next";
import { initializeServerApplication } from "@/server";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<boolean>
): Promise<void> => {
  const application = await initializeServerApplication();

  response.json(
    await application.googlePlayPurchaseManager.verifySubscription(
      (request.body as { token: string }).token
    )
  );
};
