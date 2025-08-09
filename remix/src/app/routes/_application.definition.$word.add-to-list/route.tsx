import { type JSX } from "react";
import { useParams } from "react-router";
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
