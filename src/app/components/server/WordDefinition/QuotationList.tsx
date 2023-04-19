"use client";

import classNames from "classnames/bind";
import { DefinitionComplement } from "./DefinitionComplement";
import { Quotation } from "./Quotation";
import styles from "./QuotationList.module.scss";
import { useQuotation } from "./hooks/quotation";
import type * as domain from "@/domain";

const classes = classNames.bind(styles);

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

  return quotations.length ? (
    <DefinitionComplement className={classes({ off: !on })} title="Quotations">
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
