"use client";

import styles from "./AccountSettingItem.module.scss";
import { SettingItem } from "./SettingItem.jsx";
import { SignOutButton } from "./SignOutButton.jsx";
import { AppleSignInButton } from "@/app/components/AppleSignInButton.jsx";
import { BooleanStatus } from "@/app/components/BooleanStatus.jsx";
import { GoogleSignInButton } from "@/app/components/GoogleSignInButton.jsx";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder.jsx";
import { MicrosoftSignInButton } from "@/app/components/MicrosoftSignInButton.jsx";
import { SignInDescription } from "@/app/components/SignInDescription.jsx";
import { useSettings } from "@/app/hooks/settings.jsx";

export const AccountSettingItem = (): JSX.Element => {
  const { signedIn, loading } = useSettings();

  return (
    <SettingItem
      description={<SignInDescription />}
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
