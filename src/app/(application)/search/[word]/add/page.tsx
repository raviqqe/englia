import Page from "../page.js";
import { AddToListModal } from "./AddToListModal.js";
import { Modal } from "@/app/components/index.js";

// TODO Is this necessary to enable SSG?
export const generateStaticParams = (): never[] => [];

interface IProps {
  params: { word: string };
}

export default ({ params: { word } }: IProps): JSX.Element => (
  <>
    <Page params={{ word }} />
    <Modal>
      <AddToListModal word={word} />
    </Modal>
  </>
);
