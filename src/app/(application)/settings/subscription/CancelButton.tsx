"use client";

import { CancelButton as Button } from "@/app/components/index";
import { useLinkClick, useSettings } from "@/app/hooks/index";

export const CancelButton = (): JSX.Element => {
  const { loading } = useSettings();
  const onClick = useLinkClick("/settings");

  return <Button disabled={loading.subscribed} onClick={onClick} />;
};
