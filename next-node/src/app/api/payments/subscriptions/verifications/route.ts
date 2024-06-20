import { validateToken } from "@dictionary/domain/validation";
import { valibot } from "onerpc/validation";
import { boolean } from "valibot";
import { rpcServer } from "@/main/edge/rpc-server.js";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
  subscriptionRepository,
  userRepository,
} from "@/main/server.js";

export const runtime = "nodejs";

export const POST = rpcServer.mutate(
  validateToken,
  valibot(boolean()),
  async (token, { headers }) => {
    const userId = await httpRequestAuthorizer.authorize(
      headers.get("authorization"),
    );

    const subscription = await subscriptionRepository.findByToken(token);

    if (subscription && !subscription.cancelled) {
      throw new Error("Purchase token already used");
    }

    const verified = await googlePlayPurchaseManager.verifySubscription(token);

    // TODO Remove an old linkedPurchaseToken if any.
    // TODO Is supporting subscription upgrade and downgrade flows necessary?
    // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
    if (verified) {
      await subscriptionRepository.create({ token, userId });
      await userRepository.update(userId, { subscribed: true });
    }

    return verified;
  },
  { path: "/api/payments/subscriptions/verifications" },
);
