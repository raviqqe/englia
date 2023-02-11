import { useCallback, useState } from "react";
import { useEffectOnce } from "react-use";

export const useWindowFocus = (): boolean => {
  const [focused, setFocused] = useState(false);

  const handleFocus = useCallback(() => setFocused(true), [setFocused]);
  const handleBlur = useCallback(() => setFocused(false), [setFocused]);

  useEffectOnce(() => {
    window.addEventListener("focus", handleFocus);
    window.addEventListener("blur", handleBlur);

    return () => {
      window.removeEventListener("focus", handleFocus);
      window.removeEventListener("blur", handleBlur);
    };
  });

  return focused;
};
