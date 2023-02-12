import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const verifySubscription = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.boolean())
  .mutation(async ({ ctx: { application, userId }, input: { token } }) => {
    const verified =
      await application.googlePlayPurchaseManager.verifySubscription(token);

    if (await application.userRepository.isGooglePlayPurchaseTokenUsed(token)) {
      throw new Error("Google Play purchase token already used by other user");
    }

    // TODO Remove an old linkedPurchaseToken if any.
    // TODO Is supporting subscription upgrade and downgrade flows necessary?
    // https://chromeos.dev/en/publish/play-billing-backend#verify-purchases-before-granting-entitlements
    if (verified) {
      await application.userRepository.set(userId, {
        googlePlayPurchaseToken: token,
        subscribed: true,
      });
    }

    return verified;
  });
