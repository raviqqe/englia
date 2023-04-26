import { type Props } from "../page";
import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";

const defaultWord = "a";

// TODO Enable SSG.
// export const dynamic = "force-static";

export default ({ params: { word } }: Props): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeWordSlug(word, defaultWord)} />
  </Modal>
);
