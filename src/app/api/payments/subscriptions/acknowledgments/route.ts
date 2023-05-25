import { mutate } from "onerpc";
import { z } from "zod";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
} from "@/main/server.js";

export const POST = mutate(
  z.string(),
  z.void(),
  async (token, { headers }) => {
    await httpRequestAuthorizer.authorize(headers.get("authorization"));
    await googlePlayPurchaseManager.acknowledgeSubscription(token);
  },
  { path: "/api/payments/subscriptions/acknowledgments" }
);
