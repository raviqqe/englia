import { useShare } from "@raviqqe/react-hooks";
import type { JSX } from "react";
import { CircleButton } from "../CircleButton.js";
import { ShareIcon } from "../icons/ShareIcon.js";

export const ShareButton = (): JSX.Element | null => {
  const share = useShare();

  return share ? (
    <CircleButton
      label="Share"
      onClick={async () => {
        const href = window?.location?.href;

        if (href) {
          await share(href);
        }
      }}
    >
      <ShareIcon />
    </CircleButton>
  ) : null;
};
