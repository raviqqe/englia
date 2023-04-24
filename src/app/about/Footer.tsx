import { LegalLinkList } from "../components.js";
import styles from "./Footer.module.scss.js";
import configuration from "@/configuration.json";

export const Footer = (): JSX.Element => (
  <footer className={styles.container}>
    <div>
      Copyright © {new Date().getFullYear()} {configuration.author}. All rights
      reserved.
    </div>
    <div>
      <LegalLinkList />
    </div>
  </footer>
);
