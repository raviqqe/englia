import type { JSX } from "react";
import { PillSwitch } from "../PillSwitch.js";
import { useExample } from "./hooks/example.js";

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
