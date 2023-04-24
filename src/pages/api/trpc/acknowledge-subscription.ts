import { z } from "zod";
import { authorizationMiddleware, loggingMiddleware } from "./middleware.js";
import { t } from "./trpc.js";
import { googlePlayPurchaseManager } from "@/main/server.js";

export const acknowledgeSubscription = t.procedure
  .use(loggingMiddleware)
  .use(authorizationMiddleware)
  .input(z.object({ token: z.string() }))
  .output(z.void())
  .mutation(({ input: { token } }) =>
    googlePlayPurchaseManager.acknowledgeSubscription(token)
  );
