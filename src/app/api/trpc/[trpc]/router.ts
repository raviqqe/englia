import { acknowledgeSubscription } from "./acknowledge-subscription.js";
import { getWordVariants } from "./get-word-variants.js";
import { isPurchaseTokenUsed } from "./is-purchase-token-used.js";
import { suggestWords } from "./suggest-words.js";
import { t } from "./trpc.js";
import { updateSubscriptionStatus } from "./update-subscription-status.js";
import { verifySubscription } from "./verify-subscription.js";

export const router = t.router({
  acknowledgeSubscription,
  getWordVariants,
  isPurchaseTokenUsed,
  suggestWords,
  updateSubscriptionStatus,
  verifySubscription,
});

export type Router = typeof router;
