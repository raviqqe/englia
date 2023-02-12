import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const verifySubscription = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.boolean())
  .mutation(async ({ ctx: { application, userId }, input: { token } }) => {
    if (await application.purchaseTokenRepository.find(token)) {
      throw new Error("Purchase token already used");
    }

    const verified =
      await application.googlePlayPurchaseManager.verifySubscription(token);

    // TODO Remove an old linkedPurchaseToken if any.
    // TODO Is supporting subscription upgrade and downgrade flows necessary?
    // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
    if (verified) {
      await application.userRepository.set(userId, { subscribed: true });
      await application.purchaseTokenRepository.create({ token, userId });
    }

    return verified;
  });
