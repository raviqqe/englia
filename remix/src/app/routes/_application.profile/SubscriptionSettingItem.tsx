import { type JSX } from "react";
import { CancelSubscriptionButton } from "./CancelSubscriptionButton.js";
import { SettingItem } from "./SettingItem.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { BooleanStatus } from "~/app/components/BooleanStatus.js";
import { LoadingPlaceholder } from "~/app/components/LoadingPlaceholder.js";
import { Notification } from "~/app/components/Notification.js";
import { PremiumPlanDescription } from "~/app/components/PremiumPlanDescription.js";
import { useSettings } from "~/app/hooks/settings.js";

export const SubscriptionSettingItem = (): JSX.Element => {
  const { loading, signedIn, subscribed } = useSettings();

  return (
    <SettingItem
      description={
        <>
          {!signedIn && (
            <Notification>
              Subscription to a premium plan requires account sign-in.
            </Notification>
          )}
          <PremiumPlanDescription />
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
