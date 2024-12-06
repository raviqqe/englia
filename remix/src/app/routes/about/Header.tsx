import { type JSX } from "react";
import { Link } from "react-router";
import { AppLink } from "./AppLink.js";
import styles from "./Header.module.scss";
import { ApplicationLogo } from "~/app/components/ApplicationLogo.js";
import { ApplicationName } from "~/app/components/ApplicationName.js";

const logoSize = 42;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} prefetch="viewport" to="/about">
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
