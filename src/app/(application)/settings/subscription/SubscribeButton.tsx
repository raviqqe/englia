"use client";

import { SubscribeButton as Button } from "@/app/components";
import { useApplication, useSettings } from "@/app/hooks";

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
