"use client";

import { SubscribeButton as Button } from "@/app/components/index";
import { useLinkClick } from "@/app/hooks/index";

export const SubscribeButton = (): JSX.Element => {
  const onClick = useLinkClick("/settings/subscription");

  return <Button onClick={onClick} />;
};
