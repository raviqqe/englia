import Link from "next/link";
import styles from "./AppLink.module.scss.js";
import configuration from "@/configuration.json.js";

export const AppLink = (): JSX.Element => (
  <Link
    className={styles.link}
    href="/"
    title={`${configuration.name} web app`}
  >
    Get Started
  </Link>
);
