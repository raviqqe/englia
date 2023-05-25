import { mutate } from "onerpc";
import { z } from "zod";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
  subscriptionRepository,
  userRepository,
} from "@/main/server.js";

export const POST = mutate(
  z.void(),
  z.void(),
  async (_, { headers }) => {
    const userId = await httpRequestAuthorizer.authorize(
      headers.get("authorization")
    );

    const subscription = await subscriptionRepository.findByUserId(userId);

    if (!subscription) {
      return;
    }

    const subscribed = await googlePlayPurchaseManager.getSubscriptionStatus(
      subscription.token
    );

    await subscriptionRepository.update(subscription.token, {
      cancelled: !subscribed,
    });
    await userRepository.update(userId, { subscribed });
  },
  { path: "/api/payments/subscriptions/updates" }
);
