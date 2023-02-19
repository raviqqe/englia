import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem";
import { DeviceSyncSettingItem } from "./DeviceSyncSettingItem";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem";
import { WebAppSettingItem } from "./WebAppSettingItem";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { ExternalLink, Footer, Title } from "@/app/components";
import { createTitle } from "@/app/utilities";
import { FeedbackSettingItem } from "./FeedbackSettingItem";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => (
  <main className={styles.container}>
    <Title>Settings</Title>
    <div className={styles.items}>
      <DeviceSyncSettingItem />
      <SubscriptionSettingItem />
      <WebAppSettingItem />
      <FeedbackSettingItem />
      <AccountDeletionSettingItem />
    </div>
    <Footer className={styles.footer}>
      <div>
        <ExternalLink href="/terms-of-use">Terms of Use</ExternalLink>・
        <ExternalLink href="/privacy-policy">Privacy Policy</ExternalLink>
      </div>
      <WiktionaryNotice />
    </Footer>
  </main>
);
