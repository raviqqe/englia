"use client";

import { CircleButton } from "./CircleButton";
import { ShareIcon } from "./icons";
import { useShare } from "@/app/hooks";
import { useLocation } from "react-use";

export const ShareButton = (): JSX.Element | null => {
  const location = useLocation();
  const share = useShare();

  return share ? (
    <CircleButton
      label="Share"
      onClick={async () => {
        if (location.origin) {
          await share(location.origin);
        }
      }}
    >
      <ShareIcon />
    </CircleButton>
  ) : null;
};
