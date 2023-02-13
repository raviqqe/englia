"use client";

import { useLinkClick } from "@/app/hooks";
import { CancelButton as Button } from "@/app/components";

export const CancelButton = (): JSX.Element => {
  const onClick = useLinkClick("/settings");

  return <Button onClick={onClick} />;
};
