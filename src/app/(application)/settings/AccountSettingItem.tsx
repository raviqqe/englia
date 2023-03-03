"use client";

import { FaGoogle } from "react-icons/fa/index.js";
import { SettingItem } from "./SettingItem.js";
import { SignInButton } from "./SignInButton.js";
import { SignOutButton } from "./SignOutButton.js";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder.js";
import { useSettings } from "@/app/hooks/index.js";

export const AccountSettingItem = (): JSX.Element => {
  const { signedIn, loading } = useSettings();

  return (
    <SettingItem
      description={
        <>
          Sign in to synchronize application data, such as search history and
          word lists, among multiple devices and web apps.
        </>
      }
      title="Account"
    >
      <LoadingPlaceholder loading={loading.signedIn}>
        {signedIn ? (
          <SignOutButton />
        ) : (
          <SignInButton icon={<FaGoogle />} name="Google" provider="google" />
        )}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
