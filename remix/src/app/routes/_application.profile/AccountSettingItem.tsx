import type { JSX } from "react";
import { AppleSignInButton } from "~/app/components/AppleSignInButton.js";
import { BooleanStatus } from "~/app/components/BooleanStatus.js";
import { GoogleSignInButton } from "~/app/components/GoogleSignInButton.js";
import { LoadingPlaceholder } from "~/app/components/LoadingPlaceholder.js";
import { MicrosoftSignInButton } from "~/app/components/MicrosoftSignInButton.js";
import { SignInDescription } from "~/app/components/SignInDescription.js";
import { useSettings } from "~/app/hooks/settings.js";
import styles from "./AccountSettingItem.module.css";
import { SettingItem } from "./SettingItem.js";
import { SignOutButton } from "./SignOutButton.js";

export const AccountSettingItem = (): JSX.Element => {
  const { loading, signedIn } = useSettings();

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
