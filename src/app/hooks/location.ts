import { useEffect, useState } from "react";
import { useLocation as useTrueLocation } from "react-use";
import { LocationSensorState } from "react-use/lib/useLocation";

export const useLocation = (): LocationSensorState | null => {
  const [location, setLocation] = useState<LocationSensorState | null>(null);
  const trueLocation = useTrueLocation();

  // Defer setting locations to avoid SSR mismatch.
  useEffect(() => {
    setLocation(trueLocation);
  }, [trueLocation]);

  return location;
};
