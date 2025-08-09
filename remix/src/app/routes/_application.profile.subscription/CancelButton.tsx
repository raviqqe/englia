import type { JSX } from "react";
import { CancelButton as Button } from "~/app/components/CancelButton.js";
import { useLinkClick } from "~/app/hooks/link-click.js";
import { useSettings } from "~/app/hooks/settings.js";

export const CancelButton = (): JSX.Element => {
  const { loading } = useSettings();
  const onClick = useLinkClick("/profile");

  return <Button disabled={loading.subscribed} onClick={onClick} />;
};
