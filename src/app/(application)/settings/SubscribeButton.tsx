"use client";

import { useLinkClick } from "@/app/hooks";
import { SubscribeButton as Button } from "@/app/components";

export const SubscribeButton = (): JSX.Element => {
  const onClick = useLinkClick("/settings/subscription");

  return <Button onClick={onClick} />;
};
