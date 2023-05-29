import { z } from "zod";
import { validateToken } from "@/domain/validation.js";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
} from "@/main/server.js";
import { rpcServer } from "@/main/edge.js"

export const POST = rpcServer.mutate(
  validateToken,
  z.void(),
  async (token, { headers }) => {
    await httpRequestAuthorizer.authorize(headers.get("authorization"));
    await googlePlayPurchaseManager.acknowledgeSubscription(token);
  },
  { path: "/api/payments/subscriptions/acknowledgments" }
);
