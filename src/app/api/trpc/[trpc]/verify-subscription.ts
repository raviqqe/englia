import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";
import {
  googlePlayPurchaseManager,
  subscriptionRepository,
  userRepository,
} from "@/main/server.js";

export const verifySubscription = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.boolean())
  .mutation(async ({ ctx: { userId }, input: { token } }) => {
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
  });
