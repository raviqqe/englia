"use client";

import { useLinkClick } from "@/app/hooks";
import { CancelButton as Button } from "@/app/components";

export const CancelButton = (): JSX.Element => {
  const onClick = useLinkClick("/setttings");

  return <Button onClick={onClick} />;
};
