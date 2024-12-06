import { type JSX, type ReactNode } from "react";
import { DefinitionComplement } from "./DefinitionComplement.js";
import { useQuotation } from "./hooks/quotation.js";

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
