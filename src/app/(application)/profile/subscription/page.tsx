import { CancelButton } from "./CancelButton.jsx";
import { SubscribeButton } from "./SubscribeButton.jsx";
import { SubscriptionGuard } from "./SubscriptionGuard.jsx";
import { SubscriptionPrice } from "./SubscriptionPrice.jsx";
import { ButtonGroup } from "@/app/components/ButtonGroup.jsx";
import { Dialog } from "@/app/components/Dialog.jsx";
import { Modal } from "@/app/components/Modal.jsx";
import { PremiumPlanDescription } from "@/app/components/PremiumPlanDescription.jsx";
import { Title } from "@/app/components/Title.jsx";

export const runtime = "experimental-edge";

export default (): JSX.Element => (
  <>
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
