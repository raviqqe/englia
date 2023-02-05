"use client";

import { FaGoogle } from "react-icons/fa";
import { useAsync, useAsyncRetry } from "react-use";
import { DeleteAccountButton } from "./DeleteAccountButton";
import { LegalNotice } from "./LegalNotice";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { Footer, Loading, Title } from "@/app/components";
import { useApplication } from "@/app/hooks";
import { SubscribeButton } from "./SubscribeButton";
import { CancelSubscriptionButton } from "./CancelSubscriptionButton";

export default (): JSX.Element => {
  const application = useApplication();
  const signInState = useAsyncRetry(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );
  const subscriptionState = useAsync(
    async () => application?.subscriptionChecker.check(),
    [application]
  );

  return (
    <main className={styles.container}>
      <Title>Settings</Title>
      <div className={styles.items}>
        <SettingItem
          description={
            <>
              <p>Subscription to a premium plan enables:</p>
              <ul>
                <li>Infinite search history</li>
                <li>Extra word information (in development)</li>
              </ul>
            </>
          }
          title="Premium plan"
        >
          {subscriptionState.value ? (
            <CancelSubscriptionButton />
          ) : (
            <SubscribeButton />
          )}
        </SettingItem>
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
          {signInState.loading ? (
            <Loading />
          ) : signInState.value ? (
            <SignOutButton onClick={signInState.retry} />
          ) : (
            <SignInButton
              icon={<FaGoogle />}
              name="Google"
              onClick={signInState.retry}
              provider="google"
            />
          )}
        </SettingItem>
        <SettingItem
          description={
            <>This deletes all data associated with the current account.</>
          }
          title="Delete account"
        >
          <DeleteAccountButton
            disabled={!signInState.value}
            onClick={signInState.retry}
          />
        </SettingItem>
      </div>
      <Footer className={styles.footer}>
        <LegalNotice />
        <WiktionaryNotice />
      </Footer>
    </main>
  );
};
