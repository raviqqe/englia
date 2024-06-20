import { valibot } from "onerpc/validation";
import { void_ } from "valibot";
import { rpcServer } from "@/main/edge/rpc-server.js";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
  subscriptionRepository,
  userRepository,
} from "@/main/server.js";

export const runtime = "nodejs";

export const POST = rpcServer.mutate(
  valibot(void_()),
  valibot(void_()),
  async (_, { headers }) => {
    const userId = await httpRequestAuthorizer.authorize(
      headers.get("authorization"),
    );

    const subscription = await subscriptionRepository.findByUserId(userId);

    if (!subscription) {
      return;
    }

    const subscribed = await googlePlayPurchaseManager.getSubscriptionStatus(
      subscription.token,
    );

    await subscriptionRepository.update(subscription.token, {
      cancelled: !subscribed,
    });
    await userRepository.update(userId, { subscribed });
  },
  { path: "/api/payments/subscriptions/updates" },
);
