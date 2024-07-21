import type * as domain from "@dictionary/domain";
import { Quotation } from "./Quotation.jsx";
import styles from "./QuotationList.module.scss";

interface Props {
  quotations: domain.Quotation[];
  word: string;
  variants: string[];
}

export const QuotationListContent = ({
  quotations,
  word,
  variants,
}: Props): JSX.Element | null => (
  <ul className={styles.list}>
    {quotations.map((quotation) => (
      <li className={styles.item} key={quotation.material}>
        <Quotation quotation={quotation} words={[word, ...variants]} />
      </li>
    ))}
  </ul>
);
