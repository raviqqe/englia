import { type Props } from "../page.js";
import { AddToListModal } from "./AddToListModal.jsx";
import { Modal } from "@/app/components.js";
import { decodeWordSlug } from "@/app/utilities.js";

const defaultWord = "a";

export const dynamic = "force-static";

export default ({ params: { word } }: Props): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeWordSlug(word, defaultWord)} />
  </Modal>
);
