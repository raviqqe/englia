"use client";

import { FaGoogle, FaMicrosoft } from "react-icons/fa";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { LoadingPlaceholder } from "@/app/components";
import { useSettings } from "@/app/hooks";
import { AuthenticationProvider } from "@/infrastructure/authentication-controller";
import styles from "./AccountSettingItem.module.scss";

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
            {/* TODO Add a Apple login button. */}
          </div>
        )}
      </LoadingPlaceholder>
    </SettingItem>
  );
};
