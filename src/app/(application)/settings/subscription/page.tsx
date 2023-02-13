import { Modal, SubscriptionDescription, Title } from "@/app/components";
import Page from "../page";
import { CancelButton } from "./CancelButton";
import styles from "./page.module.scss";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionGuard } from "./SubscriptionGuard";
import { SubscriptionPrice } from "./SubscriptionPrice";

export default (): JSX.Element => (
  <>
    <Page />
    <Modal>
      <main className={styles.container}>
        <Title>Premium plan 🎁</Title>
        <SubscriptionPrice />
        <SubscriptionDescription />
        <div className={styles.buttons}>
          <CancelButton />
          <SubscribeButton />
        </div>
      </main>
    </Modal>
    <SubscriptionGuard />
  </>
);
