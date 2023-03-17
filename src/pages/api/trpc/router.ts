import { acknowledgeSubscription } from "./acknowledge-subscription";
import { defineWord } from "./define-word";
import { isPurchaseTokenUsed } from "./is-purchase-token-used";
import { sampleWord } from "./sample-word";
import { suggestWords } from "./suggest-words";
import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";
import { verifySubscription } from "./verify-subscription";

export const router = t.router({
  acknowledgeSubscription,
  defineWord,
  isPurchaseTokenUsed,
  sampleWord,
  suggestWords,
  updateSubscriptionStatus,
  verifySubscription,
});

export type Router = typeof router;
