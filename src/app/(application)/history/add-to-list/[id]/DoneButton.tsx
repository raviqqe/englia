"use client";

import { Button } from "@/app/components";
import { useLinkClick } from "@/app/hooks";

export const DoneButton = (): JSX.Element => {
  const onClick = useLinkClick("/history");

  return <Button onClick={onClick}>Done</Button>;
};
