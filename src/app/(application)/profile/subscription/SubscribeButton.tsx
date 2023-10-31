"use client";

import { SubscribeButton as Button } from "@/app/components/client/SubscribeButton.jsx";
import { useSettings } from "@/app/hooks/settings.jsx";
import { purchaseController } from "@/main/client/purchase-controller.js";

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
