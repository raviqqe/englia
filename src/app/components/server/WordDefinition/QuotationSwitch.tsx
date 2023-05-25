"use client";

import { PillSwitch } from "../../PillSwitch.jsx";
import { useQuotation } from "./hooks/quotation.js";

interface Props {
  className?: string;
}

export const QuotationSwitch = ({ className }: Props): JSX.Element => {
  const { on, setOn } = useQuotation();

  return (
    <PillSwitch className={className} onChange={setOn} value={on}>
      quotations
    </PillSwitch>
  );
};
