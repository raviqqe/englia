import { createNextApiHandler } from "@trpc/server/adapters/next";
import { acknowledgeSubscription } from "./acknowledge-subscription";
import { createContext } from "./context";
import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";
import { verifySubscription } from "./verify-subscription";
import { wordSuggestions } from "./word-suggestions";

const router = t.router({
  acknowledgeSubscription,
  updateSubscriptionStatus,
  verifySubscription,
  wordSuggestions,
});

export type Router = typeof router;

export default createNextApiHandler({
  createContext,
  router,
});
