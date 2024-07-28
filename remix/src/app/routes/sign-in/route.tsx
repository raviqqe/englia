import { Outlet } from "@remix-run/react";
import { BackButton } from "./BackButton.js";
import styles from "./route.module.scss";
import { ApplicationLogo } from "~/app/components/ApplicationLogo.js";
import { ApplicationName } from "~/app/components/ApplicationName.js";
import { LegalLinkList } from "~/app/components/LegalLinkList.js";

export default (): JSX.Element => (
  <div className={styles.container}>
    <header className={styles.header}>
      <div className={styles.titleContainer}>
        <ApplicationLogo size={32} />
        <ApplicationName className={styles.title} />
      </div>
      <BackButton />
    </header>
    <Outlet />
    <footer className={styles.footer}>
      <LegalLinkList />
    </footer>
  </div>
);
