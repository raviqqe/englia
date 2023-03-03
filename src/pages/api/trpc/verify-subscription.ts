import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";

export const verifySubscription = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.boolean())
  .mutation(async ({ ctx: { application, userId }, input: { token } }) => {
    const subscription = await application.subscriptionRepository.findByToken(
      token
    );

    if (subscription && !subscription.cancelled) {
      throw new Error("Purchase token already used");
    }

    const verified =
      await application.googlePlayPurchaseManager.verifySubscription(token);

    // TODO Remove an old linkedPurchaseToken if any.
    // TODO Is supporting subscription upgrade and downgrade flows necessary?
    // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
    if (verified) {
      await application.subscriptionRepository.create({ token, userId });
      await application.userRepository.update(userId, { subscribed: true });
    }

    return verified;
  });
