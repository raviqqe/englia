"use client";

import { ReactNode } from "react";
import { DefinitionComplement } from "./DefinitionComplement.jsx";
import { Quotation } from "./Quotation.jsx";
import styles from "./QuotationList.module.scss";
import { useQuotation } from "./hooks/quotation.jsx";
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
  children,
}: Props): JSX.Element | null => {
  const { on } = useQuotation();

  return quotations.length ? (
    <DefinitionComplement
      style={on ? {} : { display: "none" }}
      title="Quotations"
    >
      {children}
    </DefinitionComplement>
  ) : null;
};
