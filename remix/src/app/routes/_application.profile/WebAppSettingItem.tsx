import { useShare } from "@raviqqe/react-hooks";
import type { JSX } from "react";
import { useLocation } from "react-use";
import { SettingItem } from "./SettingItem.js";
import { Button } from "~/app/components/Button.js";
import { LinkIcon } from "~/app/components/icons/LinkIcon.js";
import { ShareIcon } from "~/app/components/icons/ShareIcon.js";

export const WebAppSettingItem = (): JSX.Element => {
  const location = useLocation();
  const share = useShare();

  return (
    <SettingItem
      description="Our web app works in any browsers on your computers."
      title="Web app"
    >
      <Button
        icon={share ? <ShareIcon /> : <LinkIcon />}
        onClick={async () => {
          if (!location.origin) {
            return;
          }

          if (share) {
            await share(location.origin);
          } else {
            window.open(location.origin, "_blank");
          }
        }}
        theme="secondary"
      >
        {share ? "Share" : "Open"}
      </Button>
    </SettingItem>
  );
};
