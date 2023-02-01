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
import { Button } from "../components/Button";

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
      <SettingItem title="Device sync">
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
      <SettingItem title="Delete account">
        <Button icon={<FaGoogle />} onClick={retry} provider="google">
          Delete
        </Button>
      </SettingItem>
      <hr className={styles.line} />
      <WiktionaryNotice />
    </main>
  );
};
