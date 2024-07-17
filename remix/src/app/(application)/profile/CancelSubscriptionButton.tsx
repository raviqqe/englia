import { CancelButton } from "@/app/components/CancelButton.jsx";
import { purchaseController } from "@/main/client/purchase-controller.js";

export const CancelSubscriptionButton = (): JSX.Element => (
  <CancelButton onClick={() => purchaseController.cancelSubscription()} />
);
