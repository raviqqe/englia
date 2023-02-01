"use client";

import { FaGoogle } from "react-icons/fa";
import { useAsyncRetry } from "react-use";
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
          title="Device sync"
          description="Enabling device sync requires sign-in."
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
          title="Delete account"
          description="This action deletes all data associated with the current account."
        >
          <DeleteAccountButton onClick={retry} />
        </SettingItem>
      </div>
      <div className={styles.footer}>
        <WiktionaryNotice />
      </div>
    </main>
  );
};
