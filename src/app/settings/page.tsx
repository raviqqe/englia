"use client";

import { FaGoogle } from "react-icons/fa";
import { useAsyncRetry } from "react-use";
import { Loading } from "../components/Loading";
import { Title } from "../components/Title";
import { useApplication } from "../hooks/application";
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
      <SettingItem title="Data Sync">
        {loading ? (
          <Loading />
        ) : signedIn ? (
          <SignOutButton onClick={retry} />
        ) : (
          <SignInButton
            icon={<FaGoogle />}
            name="Google"
            provider="google"
            onClick={retry}
          />
        )}
      </SettingItem>
      <hr className={styles.line} />
      <WiktionaryNotice />
    </main>
  );
};
