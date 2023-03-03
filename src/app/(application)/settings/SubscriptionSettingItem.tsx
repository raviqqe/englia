"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton.js";
import { SettingItem } from "./SettingItem.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { SubscriptionDescription } from "@/app/components";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useSettings } from "@/app/hooks";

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
