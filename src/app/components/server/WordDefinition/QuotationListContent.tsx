"use client";

import { ReactNode } from "react";
import { Quotation } from "./Quotation.jsx";
import styles from "./QuotationList.module.scss";
import type * as domain from "@/domain.js";

interface Props {
  quotations: domain.Quotation[];
  word: string;
  variants: string[];
  children: ReactNode;
}

export const QuotationList = ({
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
