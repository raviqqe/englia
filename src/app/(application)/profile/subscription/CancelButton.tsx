"use client";

import { CancelButton as Button } from "@/app/components/CancelButton.jsx";
import { useLinkClick } from "@/app/hooks/link-click.js";
import { useSettings } from "@/app/hooks/settings.jsx";

export const CancelButton = (): JSX.Element => {
  const { loading } = useSettings();
  const onClick = useLinkClick("/profile");

  return <Button disabled={loading.subscribed} onClick={onClick} />;
};
