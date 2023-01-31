"use client";

import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { SignInButton } from "./SignInButton";
import { FaGoogle } from "react-icons/fa";
import { SettingItem } from "./SettingItem";
import { Title } from "../components/Title";
import { useAsyncRetry } from "react-use";
import { useApplication } from "../hooks/application";
import { SignOutButton } from "./SignOutButton";

export default (): JSX.Element => {
  const application = useApplication();
  const { value: signedIn, retry } = useAsyncRetry(
    async () => application?.authenticationController.isSignedIn(),
    [application]
  );

  return (
    <main className={styles.container}>
      <Title>Settings</Title>
      <SettingItem title="Data Sync">
        {signedIn ? (
          <SignOutButton onClick={retry} />
        ) : (
          <SignInButton icon={<FaGoogle />} name="Google" provider="google" />
        )}
      </SettingItem>
      <WiktionaryNotice />
    </main>
  );
};
