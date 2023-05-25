"use client";

import { CancelButton as Button } from "@/app/components.js";
import { useLinkClick, useSettings } from "@/app/hooks.js";

export const CancelButton = (): JSX.Element => {
  const { loading } = useSettings();
  const onClick = useLinkClick("/profile");

  return <Button disabled={loading.subscribed} onClick={onClick} />;
};
