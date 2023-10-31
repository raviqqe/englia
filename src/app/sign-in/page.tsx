import { type Metadata } from "next";
import { createTitle } from "../utility.js";
import { SignInRedirect } from "./SignInRedirect.js";
import styles from "./page.module.scss";
import { AppleSignInButton } from "@/app/components/AppleSignInButton.js";
import { GoogleSignInButton } from "@/app/components/GoogleSignInButton.js";
import { MicrosoftSignInButton } from "@/app/components/MicrosoftSignInButton.js";
import { SignInDescription } from "@/app/components/SignInDescription.js";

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
