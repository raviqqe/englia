"use client";

import { SignInDescription } from "@/app/components/SignInDescription.jsx";
import styles from "./AccountSettingItem.module.scss";
import { SettingItem } from "./SettingItem.jsx";
import { SignOutButton } from "./SignOutButton.jsx";
import { useSettings } from "@/app/hooks/settings.jsx";
import { BooleanStatus } from "@/app/components/BooleanStatus.jsx";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder.jsx";
import { GoogleSignInButton } from "@/app/components/GoogleSignInButton.jsx";
import { MicrosoftSignInButton } from "@/app/components/MicrosoftSignInButton.jsx";
import { AppleSignInButton } from "@/app/components/AppleSignInButton.jsx";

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
