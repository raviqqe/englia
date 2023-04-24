import { SignInRedirect } from "./SignInRedirect.js";
import styles from "./page.module.scss.js";
import {
  AppleSignInButton,
  GoogleSignInButton,
  MicrosoftSignInButton,
} from "@/app/components.js";

export default (): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.content}>
      <div className={styles.descriptionContainer}>
        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.description}>
          Account sign-in enables device sync, word lists, flashcards, and even
          more! If you subscribe to a premium plan later, it will be associated
          with your account.
        </p>
      </div>
      <div className={styles.buttons}>
        <GoogleSignInButton />
        <MicrosoftSignInButton />
        <AppleSignInButton />
      </div>
      <SignInRedirect />
    </div>
  </main>
);
