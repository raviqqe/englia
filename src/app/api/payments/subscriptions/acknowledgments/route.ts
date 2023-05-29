import { z } from "zod";
import { validateToken } from "@/domain/validation.js";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
} from "@/main/server.js";
import { server } from "@/app/api/server.js";

export const POST = server.mutate(
  validateToken,
  z.void(),
  async (token, { headers }) => {
    await httpRequestAuthorizer.authorize(headers.get("authorization"));
    await googlePlayPurchaseManager.acknowledgeSubscription(token);
  },
  { path: "/api/payments/subscriptions/acknowledgments" }
);
