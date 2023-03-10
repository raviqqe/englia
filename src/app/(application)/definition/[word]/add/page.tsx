import { type IProps } from "../page";
import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";

const defaultWord = "a";

export default ({ params: { word } }: IProps): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeWordSlug(word, defaultWord)} />
  </Modal>
);
