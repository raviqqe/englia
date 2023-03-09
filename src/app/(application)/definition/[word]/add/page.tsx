import { type IProps } from "../page";
import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";
import { decodeWordSlug } from "@/app/utilities";

const defaultWord = "a";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

export default ({ params: { word } }: IProps): JSX.Element => (
  <Modal>
    <AddToListModal word={decodeWordSlug(word, defaultWord)} />
  </Modal>
);
