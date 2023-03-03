"use client";

import { RiHeartAddFill } from "react-icons/ri/index";
import { Button } from "./Button";
import { useSettings } from "@/app/hooks/index";

interface IProps {
  onClick: () => void;
}

export const SubscribeButton = ({ onClick }: IProps): JSX.Element => {
  const { subscribed, subscriptionAvailable, loading } = useSettings();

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
