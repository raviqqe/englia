import { acknowledgeSubscription } from "./acknowledge-subscription";
import { findSimpleWordDefinition } from "./find-simple-word-definition";
import { listWordVariants } from "./list-word-variants";
import { isPurchaseTokenUsed } from "./is-purchase-token-used";
import { suggestWords } from "./suggest-words";
import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";
import { verifySubscription } from "./verify-subscription";

export const router = t.router({
  acknowledgeSubscription,
  findSimpleWordDefinition,
  listWordVariants,
  isPurchaseTokenUsed,
  suggestWords,
  updateSubscriptionStatus,
  verifySubscription,
});

export type Router = typeof router;
