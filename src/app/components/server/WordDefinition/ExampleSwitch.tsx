"use client";

import { PillSwitch } from "../../PillSwitch";
import { useExample } from "./hooks/example";

interface Props {
  className?: string;
}

export const ExampleSwitch = ({ className }: Props): JSX.Element => {
  const { on, setOn } = useExample();

  return (
    <PillSwitch className={className} highlighted onChange={setOn} value={on}>
      examples
    </PillSwitch>
  );
};
