import { useAsync } from "react-use";
import { CancelSubscriptionButton } from "./CancelSubscriptionButton";
import { SettingItem } from "./SettingItem";
import { SubscribeButton } from "./SubscribeButton";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useApplication } from "@/app/hooks";

export const SubscriptionSettingItem = (): JSX.Element => {
  const application = useApplication();
  const { value: subscribed, loading } = useAsync(
    async () => application?.subscriptionChecker.check(),
    [application]
  );

  return (
    <SettingItem
      description={
        <>
          <p>Subscription to a premium plan enables:</p>
          <ul>
            <li>Infinite search history</li>
            <li>Extra word information</li>
          </ul>
          <p>
            Currently, a premium plan is available only through Android apps.
          </p>
        </>
      }
      title="Premium plan"
    >
      <LoadingPlaceholder loading={loading}>
        {subscribed ? <CancelSubscriptionButton /> : <SubscribeButton />}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
