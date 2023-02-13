"use client";

import { RiHeartAddFill } from "react-icons/ri";
import { Button } from "./Button";
import { useSettings } from "@/app/hooks";

interface IProps {
  onClick: () => void;
}

export const SubscribeButton = ({ onClick }: IProps): JSX.Element => {
  const { subscriptionAvailable } = useSettings();

  return (
    <Button
      disabled={!subscriptionAvailable}
      icon={<RiHeartAddFill />}
      onClick={onClick}
    >
      Subscribe
    </Button>
  );
};
