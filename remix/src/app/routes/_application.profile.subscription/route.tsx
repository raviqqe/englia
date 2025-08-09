import type { JSX } from "react";
import { ButtonGroup } from "~/app/components/ButtonGroup.js";
import { Dialog } from "~/app/components/Dialog.js";
import { Modal } from "~/app/components/Modal.js";
import { PremiumPlanDescription } from "~/app/components/PremiumPlanDescription.js";
import { Title } from "~/app/components/Title.js";
import { CancelButton } from "./CancelButton.js";
import { SubscribeButton } from "./SubscribeButton.js";
import { SubscriptionGuard } from "./SubscriptionGuard.js";
import { SubscriptionPrice } from "./SubscriptionPrice.js";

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
