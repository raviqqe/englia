"use client";

import { DefinitionComplement } from "./DefinitionComplement";
import { Quotation } from "./Quotation";
import styles from "./QuotationList.module.scss";
import { useQuotation } from "./hooks/quotation";
import type * as domain from "@/domain";

interface Props {
  quotations: domain.Quotation[];
  word: string;
  variants: string[];
}

export const QuotationList = ({
  quotations,
  word,
  variants,
}: Props): JSX.Element | null => {
  const { on } = useQuotation();

  return on && quotations.length ? (
    <DefinitionComplement title="Quotations">
      <ul className={styles.list}>
        {quotations.map((quotation) => (
          <li className={styles.item} key={quotation.material}>
            <Quotation quotation={quotation} words={[word, ...variants]} />
          </li>
        ))}
      </ul>
    </DefinitionComplement>
  ) : null;
};
