import Page from "../page";
import { CancelButton } from "./CancelButton";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionGuard } from "./SubscriptionGuard";
import { SubscriptionPrice } from "./SubscriptionPrice";
import styles from "./page.module.scss";
import {
  ButtonGroup,
  Modal,
  SubscriptionDescription,
  Title,
} from "@/app/components";

export default (): JSX.Element => (
  <>
    <Page />
    <Modal center>
      <dialog className={styles.container}>
        <Title>Premium plan</Title>
        <SubscriptionPrice />
        <SubscriptionDescription />
        <ButtonGroup>
          <CancelButton />
          <SubscribeButton />
        </ButtonGroup>
      </dialog>
    </Modal>
    <SubscriptionGuard />
  </>
);
