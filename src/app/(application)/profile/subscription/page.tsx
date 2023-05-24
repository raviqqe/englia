import Page from "../page";
import { CancelButton } from "./CancelButton";
import { SubscribeButton } from "./SubscribeButton";
import { SubscriptionGuard } from "./SubscriptionGuard";
import { SubscriptionPrice } from "./SubscriptionPrice";
import {
  Dialog,
  ButtonGroup,
  Modal,
  PremiumPlanDescription,
  Title,
} from "@/app/components";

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
