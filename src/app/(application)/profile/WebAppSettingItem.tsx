"use client";

import { useLocation } from "react-use";
import { SettingItem } from "./SettingItem.jsx";
import { Button, LinkIcon, ShareIcon } from "@/app/components.js";
import { useShare } from "@/app/hooks.js";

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
