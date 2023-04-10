"use client";

import { SubscribeButton as Button } from "@/app/components/client";
import { useSettings } from "@/app/hooks";
import { purchaseController } from "@/main/client";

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
