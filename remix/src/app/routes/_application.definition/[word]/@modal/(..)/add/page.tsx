import { type Props } from "../../../page.js";
import { AddToListModal } from "./AddToListModal.js";
import { Modal } from "~/app/components/Modal.js";
import { decodeParameters } from "~/app/utility.js";

export default ({ params }: Props): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeParameters(params).word ?? ""} />
  </Modal>
);
