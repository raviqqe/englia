import { acknowledgeSubscription } from "./acknowledge-subscription";
import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";
import { verifySubscription } from "./verify-subscription";
import { wordSuggestions } from "./word-suggestions";

export const router = t.router({
  acknowledgeSubscription,
  updateSubscriptionStatus,
  verifySubscription,
  wordSuggestions,
});

export type Router = typeof router;
