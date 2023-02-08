import type { NextApiRequest, NextApiResponse } from "next";
import { initializeServerApplication } from "@/server";

// TODO Validate requests with Zod.
export default async (
  request: NextApiRequest,
  response: NextApiResponse<null>
): Promise<void> => {
  const { httpRequestAuthorizer, googlePlayPurchaseManager, userRepository } =
    await initializeServerApplication();

  const userId = await httpRequestAuthorizer.authorize(request.headers);
  const user = await userRepository.get(userId);

  if (user.googlePlayPurchaseToken) {
    await userRepository.set(userId, {
      ...user,
      subscribed: await googlePlayPurchaseManager.getSubscriptionStatus(
        user.googlePlayPurchaseToken
      ),
    });
  }

  response.json(null);
};
