import { ExternalLink } from "./ExternalLink";
import styles from "./Footer.module.scss";

export const Footer = (): JSX.Element => (
  <footer className={styles.container}>
    <div>Copyright © 2023 Yota Toyama. All rights reserved.</div>
    <div>
      <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
      <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>
    </div>
  </footer>
);
