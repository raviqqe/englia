import Page from "../page.js";
import { CancelButton } from "./CancelButton.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { SubscriptionGuard } from "./SubscriptionGuard.js";
import { SubscriptionPrice } from "./SubscriptionPrice.js";
import styles from "./page.module.scss.js";
import { Modal, SubscriptionDescription, Title } from "@/app/components.js";
import { ButtonGroup } from "@/app/components/ButtonGroup.js";

export default (): JSX.Element => (
  <>
    <Page />
    <Modal>
      <main className={styles.container}>
        <Title>Premium plan</Title>
        <SubscriptionPrice />
        <SubscriptionDescription />
        <ButtonGroup>
          <CancelButton />
          <SubscribeButton />
        </ButtonGroup>
      </main>
    </Modal>
    <SubscriptionGuard />
  </>
);
