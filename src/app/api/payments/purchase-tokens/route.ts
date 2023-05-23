import { z } from "zod";
import { httpRequestAuthorizer, subscriptionRepository } from "@/main/server";
import { query } from "onerpc";

export const GET = query(
  z.string(),
  z.object({ used: z.boolean() }),
  async (token, { headers }) => {
    await httpRequestAuthorizer.authorize(headers.get("authorization"));

    const subscription = await subscriptionRepository.findByToken(token);
    return { used: !!subscription && !subscription.cancelled };
  },
  { path: "/api/payments/purchase-tokens" }
);
