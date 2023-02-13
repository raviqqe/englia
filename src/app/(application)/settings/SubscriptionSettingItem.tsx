"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton";
import { SettingItem } from "./SettingItem";
import { SubscribeButton } from "./SubscribeButton";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useSettings } from "@/app/hooks";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { subscribed, subscriptionAvailable } = useSettings();

  return (
    <SettingItem
      description={
        <>
          <p>A premium plan provides:</p>
          <ul>
            <li>Infinite search history</li>
            <li>Extra word information</li>
          </ul>
          {!subscriptionAvailable && (
            <p>
              Currently, a premium plan is available only through Android apps.
            </p>
          )}
        </>
      }
      title="Premium plan"
    >
      <LoadingPlaceholder loading={subscribed === null}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
