"use client";

import { Button, LinkIcon } from "@/app/components";
import { useState } from "react";
import { useEffectOnce, useLocation } from "react-use";
import { SettingItem } from "./SettingItem";

export const WebAppSettingItem = (): JSX.Element => {
  const location = useLocation();
  const [share, setShare] = useState<typeof window.navigator.share | null>(
    null
  );

  useEffectOnce(() => {
    setShare(window.navigator.share);
  });

  return (
    <SettingItem
      description="Our web app works in any browsers on your computers."
      title="Web app"
    >
      <Button
        icon={<LinkIcon />}
        onClick={() => {
          if (share) {
            share({ url: location.origin });
          } else {
            window.open(location.origin, "_blank");
          }
        }}
        theme="secondary"
      >
        Open
      </Button>
    </SettingItem>
  );
};
