import type { JSX } from "react";
import { SubscribeButton as Button } from "~/app/components/client/SubscribeButton.js";
import { useSettings } from "~/app/hooks/settings.js";
import { purchaseController } from "~/main/client/purchase-controller.js";

export const SubscribeButton = (): JSX.Element => {
  const { reload } = useSettings();

  return (
    <Button
      onClick={async () => {
        await purchaseController.purchaseSubscription();
        reload();
      }}
    />
  );
};
