"use client";

import { useApplication, useSettings } from "@/app/hooks";
import { SettingItem } from "./SettingItem";

export const WebAppSettingItem = (): JSX.Element => {
  return (
    <SettingItem
      description="This deletes all data associated with the current account."
      title="Web app"
    >
      <DeleteAccountButton />
    </SettingItem>
  );
};
