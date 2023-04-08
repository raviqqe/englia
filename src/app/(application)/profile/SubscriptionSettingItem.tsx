"use client";

import { CancelSubscriptionButton } from "./CancelSubscriptionButton";
import { SettingItem } from "./SettingItem";
import { SubscribeButton } from "./SubscribeButton";
import {
  BooleanStatus,
  LoadingPlaceholder,
  Notification,
  SubscriptionDescription,
} from "@/app/components";
import { useSettings } from "@/app/hooks";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { signedIn, subscribed, loading } = useSettings();

  return (
    <SettingItem
      description={
        <>
          {!signedIn && (
            <Notification>
              Subscription to a premium plan requires account sign-in.
            </Notification>
          )}
          <SubscriptionDescription />
        </>
      }
      status={
        !loading.subscribed && (
          <BooleanStatus
            disabledText="Not subscribed"
            enabled={subscribed}
            enabledText="Subscribed"
          />
        )
      }
      title="Premium plan"
    >
      <LoadingPlaceholder loading={loading.subscribed}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
