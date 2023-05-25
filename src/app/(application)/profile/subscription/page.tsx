import Page from "../page.js";
import { CancelButton } from "./CancelButton.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { SubscriptionGuard } from "./SubscriptionGuard.js";
import { SubscriptionPrice } from "./SubscriptionPrice.js";
import {
  Dialog,
  ButtonGroup,
  Modal,
  PremiumPlanDescription,
  Title,
} from "@/app/components.js";

export const runtime = "edge";

export default (): JSX.Element => (
  <>
    <Page />
    <Modal center>
      <Dialog>
        <Title>Premium plan</Title>
        <SubscriptionPrice />
        <PremiumPlanDescription />
        <ButtonGroup>
          <CancelButton />
          <SubscribeButton />
        </ButtonGroup>
      </Dialog>
    </Modal>
    <SubscriptionGuard />
  </>
);
