"use client";

import { SubscribeButton as Button } from "@/app/components/index.js";
import { useApplication, useSettings } from "@/app/hooks/index.js";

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
