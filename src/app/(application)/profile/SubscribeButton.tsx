"use client";

import { SubscribeButton as Button } from "@/app/components/client/SubscribeButton.js";
import { useLinkClick } from "@/app/hooks.js";

export const SubscribeButton = (): JSX.Element => {
  const onClick = useLinkClick("/profile/subscription");

  return <Button onClick={onClick} />;
};
