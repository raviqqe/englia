import { ExternalLink } from "@/app/components/ExternalLink";
import styles from "./WiktionaryNotice.module.scss";

export const WiktionaryNotice = (): JSX.Element => (
  <div className={styles.container}>
    Powered⚡ by open data at{" "}
    <ExternalLink href="https://en.wiktionary.org/">Wiktionary</ExternalLink>{" "}
    licensed under{" "}
    <ExternalLink href="https://creativecommons.org/licenses/by-sa/3.0/">
      CC BY-SA 3.0
    </ExternalLink>
    .
  </div>
);
