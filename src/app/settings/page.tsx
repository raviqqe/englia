import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { SignInButton } from "./SignInButton";
import { FaGoogle } from "react-icons/fa";
import { SettingItem } from "./SettingItem";

export default (): JSX.Element => (
  <main className={styles.container}>
    <h1>Settings</h1>
    <SettingItem title="Data Sync">
      <SignInButton icon={<FaGoogle />} name="Google" provider="google" />
    </SettingItem>
    <WiktionaryNotice />
  </main>
);
