import type { JSX } from "react";
import { SubscribeButton as Button } from "~/app/components/client/SubscribeButton.js";
import { useLinkClick } from "~/app/hooks/link-click.js";

export const SubscribeButton = (): JSX.Element => {
  const onClick = useLinkClick("/profile/subscription");

  return <Button onClick={onClick} />;
};
