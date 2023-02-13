"use client";

import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useSettings } from "@/app/hooks";
import { FaGoogle } from "react-icons/fa";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";

export const DeviceSyncSettingItem = (): JSX.Element => {
  const { signedIn } = useSettings();

  return (
    <SettingItem
      description={
        <>
          Device sync synchronizes application data, such as search history,
          among multiple devices and web apps. It requires sign-in to confirm
          your identity.
        </>
      }
      title="Device sync"
    >
      <LoadingPlaceholder loading={signedIn === null}>
        {signedIn ? (
          <SignOutButton />
        ) : (
          <SignInButton icon={<FaGoogle />} name="Google" provider="google" />
        )}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
