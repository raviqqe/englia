import Page from "../page";
import styles from "./page.module.scss";
import { Modal, Title } from "@/app/components";
import { CancelButton } from "./CancelButton";
import { AddButton } from "./AddButton";

interface IProps {
  params: { word: string };
}

export default ({ params: { word } }: IProps): JSX.Element => (
  <>
    <Page params={{ word }} />
    <Modal>
      <main className={styles.container}>
        <Title>Add to list</Title>
        <div className={styles.buttons}>
          <CancelButton />
          <AddButton listIds={[]} word={word} />
        </div>
      </main>
    </Modal>
  </>
);
