import type { JSX } from "react";
import { RiHeartAddFill } from "react-icons/ri";
import { useSettings } from "~/app/hooks/settings.js";
import { Button } from "../Button.js";

interface Props {
  onClick: () => void;
}

export const SubscribeButton = ({ onClick }: Props): JSX.Element => {
  const { loading, subscribed, subscriptionAvailable } = useSettings();

  return (
    <Button
      disabled={
        subscribed ||
        !subscriptionAvailable ||
        loading.subscribed ||
        loading.subscriptionAvailable
      }
      icon={<RiHeartAddFill />}
      onClick={onClick}
    >
      Subscribe
    </Button>
  );
};
