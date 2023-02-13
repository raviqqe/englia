import { LegalNotice } from "./LegalNotice";
import { SubscriptionSettingItem } from "./SubscriptionSettingItem";
import { WiktionaryNotice } from "./WiktionaryNotice";
import styles from "./page.module.scss";
import { Footer, Title } from "@/app/components";
import { createTitle } from "@/app/utilities";
import { DeviceSyncSettingItem } from "./DeviceSyncSettingItem";
import { AccountDeletionSettingItem } from "./AccountDeletionSettingItem";

export const metadata = { title: createTitle("Settings") };

export default (): JSX.Element => {
  return (
    <main className={styles.container}>
      <Title>Settings</Title>
      <div className={styles.items}>
        <DeviceSyncSettingItem />
        <SubscriptionSettingItem />
        <AccountDeletionSettingItem />
      </div>
      <Footer className={styles.footer}>
        <LegalNotice />
        <WiktionaryNotice />
      </Footer>
    </main>
  );
};
