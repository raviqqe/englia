"use client";

import { PillSwitch } from "../../PillSwitch";
import { useQuotation } from "./hooks/quotations";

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
