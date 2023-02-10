"use client";

import { FaGoogle } from "react-icons/fa";
import { useAsync } from "react-use";
import { DeleteAccountButton } from "./DeleteAccountButton";
import { LegalNotice } from "./LegalNotice";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { Footer, Title } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { LoadingPlaceholder } from "@/app/components/LoadingPlaceholder";

export default (): JSX.Element => {
  const application = useApplication();
  const { value: signedIn, loading } = useAsync(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  useAsync(async () => {
    if (signedIn) {
      await application?.internalApiClient.updateSubscriptionStatus();
    }
  }, [application, signedIn]);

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
          <LoadingPlaceholder loading={loading}>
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
