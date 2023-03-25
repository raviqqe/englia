"use client";

import { CancelButton as Button } from "@/app/components";
import { useLinkClick, useSettings } from "@/app/hooks";

export const CancelButton = (): JSX.Element => {
  const { loading } = useSettings();
  const onClick = useLinkClick("/profile");

  return <Button disabled={loading.subscribed} onClick={onClick} />;
};
