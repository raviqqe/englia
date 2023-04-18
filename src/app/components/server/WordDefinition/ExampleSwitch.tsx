"use client";

import { PillSwitch } from "../../PillSwitch";
import { useExample } from "./hooks/example";
import { useSettings } from "@/app/hooks";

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
      title={
        signedIn ? undefined : "Examples are only available to signed-in users."
      }
      value={on}
    >
      examples
    </PillSwitch>
  );
};
