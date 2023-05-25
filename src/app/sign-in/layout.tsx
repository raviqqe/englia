import { type ReactNode } from "react";
import {
  ApplicationLogo,
  ApplicationName,
  LegalLinkList,
} from "../components.js";
import { BackButton } from "./BackButton.jsx";
import styles from "./layout.module.scss";

interface Props {
  children: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <div className={styles.container}>
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        <ApplicationLogo className={styles.icon} size={32} />
        <ApplicationName className={styles.title} />
      </div>
      <BackButton />
    </header>
    {children}
    <footer className={styles.footer}>
      <LegalLinkList />
    </footer>
  </div>
);
