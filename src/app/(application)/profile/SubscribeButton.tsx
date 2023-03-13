"use client";

import { SubscribeButton as Button } from "@/app/components";
import { useLinkClick } from "@/app/hooks";

export const SubscribeButton = (): JSX.Element => {
  const onClick = useLinkClick("/profile/subscription");

  return <Button onClick={onClick} />;
};
