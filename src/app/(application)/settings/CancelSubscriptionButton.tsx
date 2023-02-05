"use client";

import { Button } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { useAsync } from "react-use";
import { useRouter } from "next/navigation";

// TODO
const cancelSubscriptionUrl = "https://google.com";

export const CancelSubscriptionButton = (): JSX.Element => {
  const application = useApplication();
  const router = useRouter();
  const { value: subscribed } = useAsync(async () =>
    application?.purchaseController.isSubscriptionPurchased()
  );

  return (
    <Button
      disabled={!subscribed}
      onClick={() => router.push(cancelSubscriptionUrl)}
    >
      Cancel
    </Button>
  );
};
