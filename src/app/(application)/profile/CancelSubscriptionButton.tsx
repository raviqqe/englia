import { CancelButton } from "@/app/components.js";
import { purchaseController } from "@/main/client.js";

export const CancelSubscriptionButton = (): JSX.Element => (
  <CancelButton onClick={() => purchaseController.cancelSubscription()} />
);
