import { Dialog } from "@/app/components";
import Page from "../page";
import { CancelButton } from "./CancelButton";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionGuard } from "./SubscriptionGuard";
import { SubscriptionPrice } from "./SubscriptionPrice";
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
      <Dialog>
        <Title>Premium plan</Title>
        <SubscriptionPrice />
        <SubscriptionDescription />
        <ButtonGroup>
          <CancelButton />
          <SubscribeButton />
        </ButtonGroup>
      </Dialog>
    </Modal>
    <SubscriptionGuard />
  </>
);
