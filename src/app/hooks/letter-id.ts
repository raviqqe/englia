import { useId, useMemo } from "react";

export const useLetterId = (): string => {
  const id = useId();

  return useMemo(() => "c" + id.replace(/[^\w]/g, ""), []);
};
