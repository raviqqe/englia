import { t } from "./trpc";
import { updateSubscriptionStatus } from "./update-subscription-status";

export const router = t.router({
  updateSubscriptionStatus,
});

export type Router = typeof router;
