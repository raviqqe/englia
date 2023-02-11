import { acknowledgeSubscription } from "./acknowledge-subscription";
import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";
import { verifySubscription } from "./verify-subscription";
import { suggestWords } from "./suggest-words";

export const router = t.router({
  acknowledgeSubscription,
  suggestWords,
  updateSubscriptionStatus,
  verifySubscription,
});

export type Router = typeof router;
