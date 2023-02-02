"use client";

import { FaGoogle } from "react-icons/fa";
import { useAsyncRetry } from "react-use";
import { Footer } from "../components/Footer";
import { Loading } from "../components/Loading";
import { Title } from "../components/Title";
import { useApplication } from "../hooks/application";
import { DeleteAccountButton } from "./DeleteAccountButton";
import { SettingItem } from "./SettingItem";
import { SignInButton } from "./SignInButton";
import { SignOutButton } from "./SignOutButton";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";

export default (): JSX.Element => {
  const application = useApplication();
  const {
    value: signedIn,
    loading,
    retry,
  } = useAsyncRetry(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );

  return (
    <main className={styles.container}>
      <Title>Settings</Title>
      <div className={styles.items}>
        <SettingItem
          description="Enabling device sync requires sign-in."
          title="Device sync"
        >
          {loading ? (
            <Loading />
          ) : signedIn ? (
            <SignOutButton onClick={retry} />
          ) : (
            <SignInButton
              icon={<FaGoogle />}
              name="Google"
              onClick={retry}
              provider="google"
            />
          )}
        </SettingItem>
        <SettingItem
          description="This action deletes all data associated with the current account."
          title="Delete account"
        >
          <DeleteAccountButton disabled={!signedIn} onClick={retry} />
        </SettingItem>
      </div>
      <Footer className={styles.footer}>
        <WiktionaryNotice />
      </Footer>
    </main>
  );
};
