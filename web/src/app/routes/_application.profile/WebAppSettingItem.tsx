import { useShare } from "@raviqqe/react-hooks";
import type { JSX } from "react";
import { Button } from "~/app/components/Button.js";
import { LinkIcon } from "~/app/components/icons/LinkIcon.js";
import { ShareIcon } from "~/app/components/icons/ShareIcon.js";
import { SettingItem } from "./SettingItem.js";

export const WebAppSettingItem = (): JSX.Element => {
  const share = useShare();

  return (
    <SettingItem
      description="Our web app works in any browsers on your computers."
      title="Web app"
    >
      <Button
        icon={share ? <ShareIcon /> : <LinkIcon />}
        onClick={async () => {
          const origin = window.location?.origin;

          if (!origin) {
            return;
          }

          if (share) {
            await share(origin);
          } else {
            window.open(origin, "_blank");
          }
        }}
        theme="secondary"
      >
        {share ? "Share" : "Open"}
      </Button>
    </SettingItem>
  );
};
