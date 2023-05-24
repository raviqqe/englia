import { type Props } from "../page";
import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";

export const runtime = "edge";

const defaultWord = "a";

export default ({ params: { word } }: Props): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeWordSlug(word, defaultWord)} />
  </Modal>
);
