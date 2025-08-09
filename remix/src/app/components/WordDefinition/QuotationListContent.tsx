import type * as domain from "@dictionary/domain";
import type { JSX } from "react";
import { Quotation } from "./Quotation.js";
import styles from "./QuotationListContent.module.css";

interface Props {
  quotations: domain.Quotation[];
  variants: string[];
  word: string;
}

export const QuotationListContent = ({
  quotations,
  variants,
  word,
}: Props): JSX.Element | null => (
  <ul className={styles.list}>
    {quotations.map((quotation) => (
      <li className={styles.item} key={quotation.material}>
        <Quotation quotation={quotation} words={[word, ...variants]} />
      </li>
    ))}
  </ul>
);
