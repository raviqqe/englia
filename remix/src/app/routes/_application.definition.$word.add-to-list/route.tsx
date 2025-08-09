import type { JSX } from "react";
import { useParams } from "react-router";
import { Modal } from "~/app/components/Modal.js";
import { AddToListModal } from "./AddToListModal.js";

export default (): JSX.Element => {
  const { word = "" } = useParams();

  return (
    <Modal>
      <AddToListModal word={word} />
    </Modal>
  );
};
