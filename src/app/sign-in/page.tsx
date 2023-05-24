import { type Metadata } from "next";
import { createTitle } from "../utilities";
import { SignInRedirect } from "./SignInRedirect";
import styles from "./page.module.scss";
import {
  AppleSignInButton,
  GoogleSignInButton,
  MicrosoftSignInButton,
  SignInDescription,
} from "@/app/components";

export const runtime = "edge";

export const metadata: Metadata = {
  title: createTitle("Sign In"),
};

export default (): JSX.Element => (
  <main className={styles.container}>
    <div className={styles.content}>
      <div className={styles.descriptionContainer}>
        <h1 className={styles.title}>Sign In</h1>
        <p className={styles.description}>
          <SignInDescription />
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
