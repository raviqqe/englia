"use client";

import { SubscribeButton as Button } from "@/app/components.js";
import { useLinkClick } from "@/app/hooks/index.js";

export const SubscribeButton = (): JSX.Element => {
  const onClick = useLinkClick("/settings/subscription");

  return <Button onClick={onClick} />;
};
