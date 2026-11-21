import type { JSX } from "react";
import { Link } from "react-router";
import { ApplicationLogo } from "~/app/components/ApplicationLogo.js";
import { ApplicationName } from "~/app/components/ApplicationName.js";
import { AnchorLink } from "./AnchorLink.js";
import { AppLink } from "./AppLink.js";
import { appListAnchor, featureListAnchor } from "./anchor.js";
import styles from "./Header.module.scss";

const logoSize = 42;

export const Header = (): JSX.Element => (
  <header className={styles.root}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} prefetch="viewport" to="/about">
        <ApplicationLogo className={styles.icon} size={logoSize} />
        <ApplicationName className={styles.title} />
      </Link>
      <nav className={styles.links}>
        <AnchorLink anchor={featureListAnchor}>Features</AnchorLink>
        <AnchorLink anchor={appListAnchor}>Apps</AnchorLink>
      </nav>
    </div>
    <AppLink>Get Started</AppLink>
  </header>
);
