import { type ReactNode } from "react";
import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem.js";
import { AccountSettingItem } from "./AccountSettingItem.js";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem.js";
import { ThemeSettingItem } from "./ThemeSettingItem.js";
import { WebAppSettingItem } from "./WebAppSettingItem.js";
import styles from "./layout.module.scss";
import {
  ExternalLink,
  Footer,
  Title,
  WiktionaryNotice,
} from "@/app/components.js";
import configuration from "@/configuration.json";

interface Props {
  children?: ReactNode;
}

export default ({ children }: Props): JSX.Element => (
  <main className={styles.container}>
    <Title>Profile</Title>
    <div className={styles.items}>
      <AccountSettingItem />
      <SubscriptionSettingItem />
      <ThemeSettingItem />
      <WebAppSettingItem />
      <AccountDeletionSettingItem />
    </div>
    <Footer className={styles.footer}>
      <div>
        <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
        <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>・
        <ExternalLink href={configuration.feedbackUrl}>Feedback</ExternalLink>
      </div>
      <WiktionaryNotice />
    </Footer>
    {children}
  </main>
);
