import styles from "./page.module.scss";
import {
  AppleSignInButton,
  GoogleSignInButton,
  MicrosoftSignInButton,
} from "@/app/components";

export default (): JSX.Element => (
  <main className={styles.container}>
    <h1 className={styles.title}>Sign In</h1>
    <div className={styles.buttons}>
      <GoogleSignInButton />
      <MicrosoftSignInButton />
      <AppleSignInButton />
    </div>
  </main>
);
