import Link from "next/link.js";
import { AppLink } from "./AppLink.js";
import styles from "./Header.module.scss";
import { ApplicationLogo, ApplicationName } from "@/app/components.js";

const logoSize = 42;

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} href="/about">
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
