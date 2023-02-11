import { createNextApiHandler } from "@trpc/server/adapters/next";
import { verifySubscription } from "./verify-subscription";
import { createContext } from "./context";
import { t } from "./trpc";
import { wordSuggestions } from "./word-suggestions";
import { acknowledgeSubscription } from "./acknowledge-subscription";

const router = t.router({
  acknowledgeSubscription,
  verifySubscription,
  wordSuggestions,
});

export type Router = typeof router;

export default createNextApiHandler({
  createContext,
  router,
});
