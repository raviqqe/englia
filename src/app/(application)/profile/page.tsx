import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem";
import { AccountSettingItem } from "./AccountSettingItem";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem";
import { ThemeSettingItem } from "./ThemeSettingItem";
import { WebAppSettingItem } from "./WebAppSettingItem";
import styles from "./page.module.scss";
import {
  ExternalLink,
  Footer,
  Title,
  WiktionaryNotice,
} from "@/app/components";
import { createTitle } from "@/app/utilities";
import configuration from "@/configuration.json";

export const runtime = "edge";

export const metadata = { title: createTitle("Profile") };

export default (): JSX.Element => (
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
  </main>
);
