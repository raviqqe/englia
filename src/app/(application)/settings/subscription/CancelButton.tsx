"use client";

import { CancelButton as Button } from "@/app/components";
import { useLinkClick } from "@/app/hooks";

export const CancelButton = (): JSX.Element => {
  const onClick = useLinkClick("/settings");

  return <Button onClick={onClick} />;
};
