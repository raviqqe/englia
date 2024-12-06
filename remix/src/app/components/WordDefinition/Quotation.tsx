import type * as domain from "@dictionary/domain";
import { type JSX } from "react";
import { LinkedText } from "../LinkedText.js";
import styles from "./Quotation.module.css";

interface Props {
  quotation: domain.Quotation;
  words?: string[];
}

export const Quotation = ({
  quotation: { material, quotation },
  words,
}: Props): JSX.Element => (
  <div className={styles.container}>
    <p className={styles.quotation}>
      <LinkedText words={words}>{quotation}</LinkedText>
    </p>
    <p className={styles.material}>{material}</p>
  </div>
);
