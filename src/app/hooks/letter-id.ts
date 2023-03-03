import { useId, useMemo } from "react";

export const useLetterId = (): string => {
  const id = useId();

  // Make sure an ID starts with an alphabet.
  return useMemo(() => "c" + id.replace(/[^\w]/g, ""), [id]);
};
