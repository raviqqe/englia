"use client";

import { Button } from "@/app/components";
import { useState } from "react";
import { useEffectOnce, useLocation } from "react-use";
import { SettingItem } from "./SettingItem";

export const WebAppSettingItem = (): JSX.Element | null => {
  const location = useLocation();
  const [share, setShare] = useState<typeof window.navigator.share | null>(
    null
  );

  useEffectOnce(() => {
    setShare(window.navigator.share);
  });

  return share ? (
    <SettingItem
      description="Our web app works in any browsers on your desktops, laptops, or tablets."
      title="Web app"
    >
      <Button onClick={() => share?.({ url: location.origin })}>Open</Button>
    </SettingItem>
  ) : null;
};
