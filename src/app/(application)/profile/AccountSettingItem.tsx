"use client";

import { FaApple, FaGoogle, FaMicrosoft } from "react-icons/fa";
import styles from "./AccountSettingItem.module.scss";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { BooleanStatus, LoadingPlaceholder } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { AuthenticationProvider } from "@/domain";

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
            enabled={signedIn}
            enabledText="Signed in"
            disabledText="Signed out"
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
            <SignInButton
              icon={<FaGoogle />}
              name="Google"
              provider={AuthenticationProvider.Google}
            />
            <SignInButton
              icon={<FaMicrosoft />}
              name="Microsoft"
              provider={AuthenticationProvider.Microsoft}
            />
            <SignInButton
              icon={<FaApple />}
              name="Apple"
              provider={AuthenticationProvider.Apple}
            />
          </div>
        )}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
