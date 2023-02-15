import { useState } from "react";
import { useEffectOnce } from "react-use";

export const useLocation = (): Location | null => {
  const [location, setLocation] = useState<Location | null>(null);

  useEffectOnce(() => {
    setLocation(window.location);
  });

  return location;
};
