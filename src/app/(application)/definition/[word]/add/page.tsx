import { type IProps } from "../page";
import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

export default ({ params: { word } }: IProps): JSX.Element => (
  <Modal>
    <AddToListModal word={word} />
  </Modal>
);
