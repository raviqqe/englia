"use client";

import classNames from "classnames/bind";
import { LinkedText } from "../../LinkedText";
import styles from "./QuotationList.module.scss";
import { useQuotation } from "./hooks/quotation";
import { type Quotation } from "@/domain";

const classes = classNames.bind(styles);

interface Props {
  quotations: Quotation[];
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
      {quotations.map(({ material, quotation }) => (
        <li className={styles.item} key={material}>
          <p className={styles.quotation}>
            {/* Avoid instantiating too many elements on SSG. */}
            {on ? (
              <LinkedText words={[word, ...variants]}>{quotation}</LinkedText>
            ) : (
              quotation
            )}
          </p>
        </li>
      ))}
    </ul>
  ) : null;
};
