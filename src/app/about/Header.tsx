import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import { AppLink } from "./AppLink.jsx";
import styles from "./Header.module.scss";
import { ApplicationName } from "@/app/components.js";

const Link = defaultImport(defaultLink);

export const Header = (): JSX.Element => (
  <header className={styles.container}>
    <div className={styles.leftContainer}>
      <Link className={styles.titleContainer} href="/about">
        <h1 className={styles.title}>
          <ApplicationName />
        </h1>
      </Link>
      <div className={styles.links}>{/* TODO Put links. */}</div>
    </div>
    <AppLink />
  </header>
);
