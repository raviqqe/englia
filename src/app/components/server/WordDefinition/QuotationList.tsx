"use client";

import classNames from "classnames/bind";
import { LinkedText } from "../../LinkedText";
import styles from "./QuotationList.module.scss";
import { useQuotations } from "./hooks/quotations";

const classes = classNames.bind(styles);

interface Props {
  quotations: string[];
  word: string;
  variants: string[];
}

export const QuotationList = ({
  quotations,
  word,
  variants,
}: Props): JSX.Element | null => {
  const { on } = useQuotations();

  return quotations.length ? (
    <ul className={classes("container", { on })}>
      {quotations.map((quotation) => (
        <li className={styles.item} key={quotation}>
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
