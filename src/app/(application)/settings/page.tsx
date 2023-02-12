"use client";

import { FaGoogle } from "react-icons/fa";
import { DeleteAccountButton } from "./DeleteAccountButton";
import { LegalNotice } from "./LegalNotice";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { Footer, Title } from "@/app/components";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";
import { useSettings } from "@/app/hooks";
import { createTitle } from "@/app/utilities";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => {
  const { signedIn } = useSettings();

  return (
    <main className={styles.container}>
      <Title>Settings</Title>
      <div className={styles.items}>
        <SettingItem
          description={
            <>
              Device sync synchronizes application data, such as search history,
              among multiple devices and web apps. It requires sign-in to
              confirm your identity.
            </>
          }
          title="Device sync"
        >
          <LoadingPlaceholder loading={signedIn === null}>
            {signedIn ? (
              <SignOutButton />
            ) : (
              <SignInButton
                icon={<FaGoogle />}
                name="Google"
                provider="google"
              />
            )}
          </LoadingPlaceholder>
        </SettingItem>
        <SubscriptionSettingItem />
        <SettingItem
          description={
            <>This deletes all data associated with the current account.</>
          }
          title="Delete account"
        >
          <DeleteAccountButton />
        </SettingItem>
      </div>
      <Footer className={styles.footer}>
        <LegalNotice />
        <WiktionaryNotice />
      </Footer>
    </main>
  );
};
