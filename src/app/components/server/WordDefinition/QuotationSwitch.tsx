"use client";

import { PillSwitch } from "../../PillSwitch";
import { useQuotations } from "./hooks/quotations";

interface Props {
  className?: string;
}

export const QuotationSwitch = ({ className }: Props): JSX.Element => {
  const { on, setOn } = useQuotations();

  return (
    <PillSwitch className={className} onChange={setOn} value={on}>
      quotations
    </PillSwitch>
  );
};
