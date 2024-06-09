import { boolean, object } from "valibot";
import { validateToken } from "@dictionary/domain/validation";
import { rpcServer } from "@/main/edge/rpc-server.js";
import {
  httpRequestAuthorizer,
  subscriptionRepository,
} from "@/main/server.js";

export const runtime = "nodejs";

export const GET = rpcServer.query(
  validateToken,
  object({ used: boolean() }),
  async (token, { headers }) => {
    await httpRequestAuthorizer.authorize(headers.get("authorization"));

    const subscription = await subscriptionRepository.findByToken(token);
    return { used: !!subscription && !subscription.cancelled };
  },
  { path: "/api/payments/purchase-tokens" },
);
