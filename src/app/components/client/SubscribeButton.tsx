"use client";

import { RiHeartAddFill } from "react-icons/ri/index.esm.js";
import { Button } from "../Button.jsx";
import { useSettings } from "@/app/hooks.js";

interface Props {
  onClick: () => void;
}

export const SubscribeButton = ({ onClick }: Props): JSX.Element => {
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
