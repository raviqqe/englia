"use client";

import { useState } from "react";
import { PillSwitch } from "../../PillSwitch";

export const ExampleButton = (): JSX.Element => {
  const [on, setOn] = useState(false);

  return (
    <PillSwitch value={on} onChange={() => setOn}>
      examples
    </PillSwitch>
  );
};
