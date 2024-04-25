"use client";

import { type ReactNode } from "react";
import { DefinitionComplement } from "./DefinitionComplement.jsx";
import { useQuotation } from "./hooks/quotation.jsx";

interface Props {
  children: ReactNode;
}

export const QuotationList = ({ children }: Props): JSX.Element | null => {
  const { on } = useQuotation();

  return (
    <DefinitionComplement
      style={on ? {} : { display: "none" }}
      title="Quotations"
    >
      {children}
    </DefinitionComplement>
  );
};
