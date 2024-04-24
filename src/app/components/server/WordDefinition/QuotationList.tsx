"use client";

import classNames from "classnames/bind";
import { DefinitionComplement } from "./DefinitionComplement.jsx";
import { Quotation } from "./Quotation.jsx";
import styles from "./QuotationList.module.scss";
import { useQuotation } from "./hooks/quotation.jsx";
import type * as domain from "@/domain.js";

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
    <DefinitionComplement
      className={classes({ hidden: !on })}
      title="Quotations"
    >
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
