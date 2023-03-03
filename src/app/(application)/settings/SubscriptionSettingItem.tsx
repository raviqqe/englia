"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton.js";
import { SettingItem } from "./SettingItem.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { SubscriptionDescription } from "@/app/components/index.js";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder.js";
import { useSettings } from "@/app/hooks/index.js";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { subscribed, loading } = useSettings();

  return (
    <SettingItem description={<SubscriptionDescription />} title="Premium plan">
      <LoadingPlaceholder loading={loading.subscribed}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
