import Link from "next/link.js";
import styles from "./AppLink.module.scss";
import configuration from "@/configuration.json";

export const AppLink = (): JSX.Element => (
  <Link
    className={styles.link}
    href="/"
    title={`${configuration.name} web app`}
  >
    Get Started
  </Link>
);
