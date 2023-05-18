"use client";

import styles from "./AccountSettingItem.module.scss.js";
import { SettingItem } from "./SettingItem.js";
import { SignOutButton } from "./SignOutButton.js";
import {
  AppleSignInButton,
  BooleanStatus,
  GoogleSignInButton,
  LoadingPlaceholder,
  MicrosoftSignInButton,
} from "@/app/components.js";
import { useSettings } from "@/app/hooks.js";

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
      status={
        !loading.signedIn && (
          <BooleanStatus
            disabledText="Signed out"
            enabled={signedIn}
            enabledText="Signed in"
          />
        )
      }
      title="Account"
    >
      <LoadingPlaceholder loading={loading.signedIn}>
        {signedIn ? (
          <SignOutButton />
        ) : (
          <div className={styles.buttons}>
            <GoogleSignInButton />
            <MicrosoftSignInButton />
            <AppleSignInButton />
          </div>
        )}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
