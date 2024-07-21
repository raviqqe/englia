import type * as domain from "@dictionary/domain";
import { LinkedText } from "../../LinkedText.jsx";
import styles from "./Quotation.module.scss";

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
