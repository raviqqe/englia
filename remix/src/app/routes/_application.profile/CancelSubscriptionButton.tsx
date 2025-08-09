import type { JSX } from "react";
import { CancelButton } from "~/app/components/CancelButton.js";
import { purchaseController } from "~/main/client/purchase-controller.js";

export const CancelSubscriptionButton = (): JSX.Element => (
  <CancelButton onClick={() => purchaseController.cancelSubscription()} />
);
