import { type JSX } from "react";
import { type MetaFunction } from "react-router";
import { BackButton } from "./BackButton.js";
import styles from "./route.module.scss";
import { AppleSignInButton } from "~/app/components/AppleSignInButton.js";
import { ApplicationLogo } from "~/app/components/ApplicationLogo.js";
import { ApplicationName } from "~/app/components/ApplicationName.js";
import { GoogleSignInButton } from "~/app/components/GoogleSignInButton.js";
import { LegalLinkList } from "~/app/components/LegalLinkList.js";
import { MicrosoftSignInButton } from "~/app/components/MicrosoftSignInButton.js";
import { SignInDescription } from "~/app/components/SignInDescription.js";
import { createTitle, mergeMeta } from "~/app/utility.js";

export const meta: MetaFunction = ({ matches }) =>
  mergeMeta(matches, [{ title: createTitle("Sign In") }]);

export default (): JSX.Element => (
  <div className={styles.container}>
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        <ApplicationLogo size={32} />
        <ApplicationName className={styles.title} />
      </div>
      <BackButton />
    </header>
    <main className={styles.contentContainer}>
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
      </div>
    </main>
    <footer className={styles.footer}>
      <LegalLinkList />
    </footer>
  </div>
);
