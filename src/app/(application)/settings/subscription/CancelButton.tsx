"use client";

import { CancelButton as Button } from "@/app/components/index.js";
import { useLinkClick, useSettings } from "@/app/hooks/index.js";

export const CancelButton = (): JSX.Element => {
  const { loading } = useSettings();
  const onClick = useLinkClick("/settings");

  return <Button disabled={loading.subscribed} onClick={onClick} />;
};
