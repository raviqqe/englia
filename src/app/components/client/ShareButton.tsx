"use client";

import { useLocation } from "react-use";
import { CircleButton } from "../CircleButton.jsx";
import { ShareIcon } from "../icons/ShareIcon.jsx";
import { useShare } from "@/app/hooks/share.js";

export const ShareButton = (): JSX.Element | null => {
  const location = useLocation();
  const share = useShare();

  return share ? (
    <CircleButton
      label="Share"
      onClick={async () => {
        if (location.href) {
          await share(location.href);
        }
      }}
    >
      <ShareIcon />
    </CircleButton>
  ) : null;
};
