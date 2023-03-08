"use client";

import { SubscribeButton as Button } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { purchaseController } from "@/entries/client/purchase-controller";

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
