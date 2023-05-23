import { acknowledgeSubscription } from "./acknowledge-subscription";
import { isPurchaseTokenUsed } from "./is-purchase-token-used";
import { listWordVariants } from "./list-word-variants";
import { suggestWords } from "./suggest-words";
import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";
import { verifySubscription } from "./verify-subscription";

export const router = t.router({
  acknowledgeSubscription,
  isPurchaseTokenUsed,
  listWordVariants,
  suggestWords,
  updateSubscriptionStatus,
  verifySubscription,
});

export type Router = typeof router;
