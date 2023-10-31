"use client";

import { PillSwitch } from "../../PillSwitch.jsx";
import { useExample } from "./hooks/example.jsx";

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
