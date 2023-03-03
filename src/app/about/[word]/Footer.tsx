import { ExternalLink } from "./ExternalLink.js";
import styles from "./Footer.module.scss.js";
import configuration from "@/configuration.json.js";

export const Footer = (): JSX.Element => (
  <footer className={styles.container}>
    <div>
      Copyright © {new Date().getFullYear()} {configuration.author}. All rights
      reserved.
    </div>
    <div>
      <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
      <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>
    </div>
  </footer>
);
