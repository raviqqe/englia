"use client";

import { PillSwitch } from "../../PillSwitch";
import { useExamples } from "./hooks/examples";

export const ExampleSwitch = (): JSX.Element => {
  const { on, setOn } = useExamples();

  return (
    <PillSwitch onChange={setOn} value={on}>
      examples
    </PillSwitch>
  );
};
