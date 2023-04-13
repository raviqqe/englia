import { ReactNode } from "react";
import styles from "./layout.module.scss";
import { ApplicationLogo, ApplicationName, LegalLinkList } from "../components";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <div className={styles.container}>
    <header className={styles.header}>
      <ApplicationLogo className={styles.icon} size={32} />
      <ApplicationName className={styles.title} />
    </header>
    {children}
    <footer className={styles.footer}>
      <LegalLinkList />
    </footer>
  </div>
);
