import { Link } from "@remix-run/react";
import { AppLink } from "./AppLink.jsx";
import styles from "./Header.module.scss";
import { ApplicationLogo } from "~/app/components/ApplicationLogo.jsx";
import { ApplicationName } from "~/app/components/ApplicationName.jsx";

const logoSize = 42;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} to="/about">
        <ApplicationLogo className={styles.icon} size={logoSize} />
        <h1 className={styles.title}>
          <ApplicationName />
        </h1>
      </Link>
      <div className={styles.links}>{/* TODO Put links. */}</div>
    </div>
    <AppLink />
  </header>
);
