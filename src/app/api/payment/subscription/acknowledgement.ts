import { z } from "zod";
import { googlePlayPurchaseManager } from "@/main/server";
import { mutate } from "onerpc";

export const POST = mutate(
  z.string(),
  z.void(),
  (token) => googlePlayPurchaseManager.acknowledgeSubscription(token),
  { path: "/api/payment/subscription/acknowledgement" }
);
