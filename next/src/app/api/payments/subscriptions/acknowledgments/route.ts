import { validateToken } from "@dictionary/domain/validation";
import { void_ } from "valibot";
import { rpcServer } from "@/main/edge/rpc-server.js";
import {
  googlePlayPurchaseManager,
  httpRequestAuthorizer,
} from "@/main/server.js";

export const runtime = "nodejs";

export const POST = rpcServer.mutate(
  validateToken,
  void_(),
  async (token, { headers }) => {
    await httpRequestAuthorizer.authorize(headers.get("authorization"));
    await googlePlayPurchaseManager.acknowledgeSubscription(token);
  },
  { path: "/api/payments/subscriptions/acknowledgments" },
);
