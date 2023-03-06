import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";
import { IProps } from "../page";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

export default ({ params: { word } }: IProps): JSX.Element => (
  <Modal>
    <AddToListModal word={word} />
  </Modal>
);
