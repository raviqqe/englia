// TODO Fix this.
import Page from "../page.jsx";
import { CancelButton } from "./CancelButton.jsx";
import { SubscribeButton } from "./SubscribeButton.jsx";
import { SubscriptionGuard } from "./SubscriptionGuard.jsx";
import { SubscriptionPrice } from "./SubscriptionPrice.jsx";
import {
  Dialog,
  ButtonGroup,
  Modal,
  PremiumPlanDescription,
  Title,
} from "@/app/components.js";

export const runtime = "nodejs";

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
