"use client";

import { useApplication, useSettings } from "@/app/hooks";
import { SubscribeButton as Button } from "@/app/components";

export const SubscribeButton = (): JSX.Element => {
  const application = useApplication();
  const { reload } = useSettings();

  return (
    <Button
      onClick={async () => {
        await application?.purchaseController.purchaseSubscription();
        reload();
      }}
    />
  );
};
