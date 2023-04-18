"use client";

import { useSettings } from "@/app/hooks";
import { PillSwitch } from "../../PillSwitch";
import { useExample } from "./hooks/example";

interface Props {
  className?: string;
}

export const ExampleSwitch = ({ className }: Props): JSX.Element => {
  const { signedIn } = useSettings();
  const { on, setOn } = useExample();

  return (
    <PillSwitch
      className={className}
      disabled={!signedIn}
      highlighted
      onChange={setOn}
      value={on}
    >
      examples
    </PillSwitch>
  );
};
