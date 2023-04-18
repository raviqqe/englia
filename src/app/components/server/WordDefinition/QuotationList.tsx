"use client";

import classNames from "classnames/bind";
import styles from "./QuotationList.module.scss";
import { useQuotation } from "./hooks/quotation";
import * as domain from "@/domain";
import { Quotation } from "./Quotation";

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
    <ul className={classes("container", { on })}>
      {quotations.map((quotation) => (
        <li className={styles.item} key={quotation.material}>
          <Quotation quotation={quotation} words={[word, ...variants]} />
        </li>
      ))}
    </ul>
  ) : null;
};
