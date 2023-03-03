import { defaultImport } from "default-import";
import defaultLink from "next/link.js";
import styles from "./AppLink.module.scss";

const Link = defaultImport(defaultLink);

export const AppLink = (): JSX.Element => (
  <Link className={styles.link} href="/">
    Go to app
  </Link>
);
