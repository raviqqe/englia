import { authorizationMiddleware } from "./middleware";
import { t } from "./trpc";
import { z } from "zod";

export const acknowledgeSubscription = t.procedure
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.null())
  .mutation(() => null);
