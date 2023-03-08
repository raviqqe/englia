import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware";
import { t } from "./trpc";
import { googlePlayPurchaseManager } from "@/entries/server/google-play-purchase-manager";
import { subscriptionRepository } from "@/entries/server/subscription-repository";
import { userRepository } from "@/entries/server/user-repository";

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
