import { type ReactNode } from "react";
import { ApplicationLogo, ApplicationName, LegalLinkList } from "../components";
import { BackButton } from "./BackButton";
import styles from "./layout.module.scss";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <div className={styles.container}>
    <header className={styles.header}>
      <ApplicationLogo className={styles.icon} size={32} />
      <ApplicationName className={styles.title} />
      <BackButton />
    </header>
    {children}
    <footer className={styles.footer}>
      <LegalLinkList />
    </footer>
  </div>
);
