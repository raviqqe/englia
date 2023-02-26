import Page from "../page";
import { CancelButton } from "./CancelButton";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionGuard } from "./SubscriptionGuard";
import { SubscriptionPrice } from "./SubscriptionPrice";
import styles from "./page.module.scss";
import { Modal, SubscriptionDescription, Title } from "@/app/components";
import { ButtonGroup } from "@/app/components/ButtonGroup";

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
