"use client";

import { FaGoogle } from "react-icons/fa";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useSettings } from "@/app/hooks";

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
      title="Device sync"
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
