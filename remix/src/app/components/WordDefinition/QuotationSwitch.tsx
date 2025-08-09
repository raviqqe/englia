import type { JSX } from "react";
import { PillSwitch } from "../PillSwitch.js";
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
