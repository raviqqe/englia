import * as domain from "@/domain";
import styles from "./Qutoation.module.scss";
import { LinkedText } from "../../LinkedText";

interface Props {
  words?: string[];
  quotation: domain.Quotation;
}

export const Quotation = ({
  words,
  quotation: { quotation, material },
}: Props): JSX.Element => (
  <div className={styles.container}>
    <p className={styles.quotation}>
      <LinkedText words={words}>{quotation}</LinkedText>
    </p>
    <p className={styles.material}>{material}</p>
  </div>
);
