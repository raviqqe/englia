"use client";

import { FaGoogle } from "react-icons/fa/index";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { LoadingPlaceholder } from "@/app/components/index";
import { useSettings } from "@/app/hooks/index";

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
