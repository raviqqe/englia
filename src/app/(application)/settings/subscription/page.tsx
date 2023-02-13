import Page from "../page";
import { CancelButton } from "./CancelButton";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionGuard } from "./SubscriptionGuard";
import { SubscriptionPrice } from "./SubscriptionPrice";
import styles from "./page.module.scss";
import { Modal, SubscriptionDescription, Title } from "@/app/components";

export default (): JSX.Element => (
  <>
    <Page />
    <Modal>
      <main className={styles.container}>
        <Title>Premium plan</Title>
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
