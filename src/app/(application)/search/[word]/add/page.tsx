import Page from "../page";
import { AddToListModal } from "./AddToListModal";
import { Modal } from "@/app/components";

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
