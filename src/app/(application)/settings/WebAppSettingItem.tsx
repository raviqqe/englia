"use client";

import { useState } from "react";
import { useEffectOnce, useLocation } from "react-use";
import { SettingItem } from "./SettingItem";
import { Button, LinkIcon, ShareIcon } from "@/app/components";

export const WebAppSettingItem = (): JSX.Element => {
  const location = useLocation();
  const [shareable, setShareable] = useState(false);

  useEffectOnce(() => {
    setShareable(!!window.navigator.share);
  });

  return (
    <SettingItem
      description="Our web app works in any browsers on your computers."
      title="Web app"
    >
      <Button
        icon={shareable ? <ShareIcon /> : <LinkIcon />}
        onClick={async () => {
          if (shareable) {
            try {
              await window.navigator.share({ url: location.origin });
            } catch (error) {
              if (
                error instanceof Error &&
                error.message === "AbortError: Share cancelled"
              ) {
                return;
              }

              throw error;
            }
          } else {
            window.open(location.origin, "_blank");
          }
        }}
        theme="secondary"
      >
        {shareable ? "Share" : "Open"}
      </Button>
    </SettingItem>
  );
};
