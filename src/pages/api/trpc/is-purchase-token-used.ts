import { z } from "zod";
import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";

export const isPurchaseTokenUsed = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.boolean())
  .query(async ({ ctx: { application }, input: { token } }) => {
    const subscription = await application.subscriptionRepository.findByToken(
      token
    );

    return !!subscription && !subscription.cancelled;
  });
