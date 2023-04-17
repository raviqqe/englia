"use client";

import { PillSwitch } from "../../PillSwitch";
import { useExamples } from "./hooks/examples";

interface Props {
  className?: string;
}

export const ExampleSwitch = ({ className }: Props): JSX.Element => {
  const { on, setOn } = useExamples();

  return (
    <PillSwitch className={className} onChange={setOn} value={on}>
      quotations
    </PillSwitch>
  );
};
