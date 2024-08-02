import { useParams } from "@remix-run/react";
import { AddToListModal } from "./AddToListModal.js";
import { Modal } from "~/app/components/Modal.js";

export default (): JSX.Element => {
  const { word = "" } = useParams();

  return (
    <Modal>
      <AddToListModal word={word} />
    </Modal>
  );
};
