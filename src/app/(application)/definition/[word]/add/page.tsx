import { type Props } from "../page.js";
import { AddToListModal } from "./AddToListModal.jsx";
import { Modal } from "@/app/components/Modal.jsx";
import { decodeParameters } from "@/app/utility.js";

export const runtime = "experimental-edge";

export const dynamic = "force-static";

export default ({ params }: Props): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeParameters(params).word ?? ""} />
  </Modal>
);
