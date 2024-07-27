import { useSearchParams } from "@remix-run/react";

export const useScreenshotWidth = (): number | undefined => {
  const [parameters] = useSearchParams();
  const width = parameters.get("width");

  return width ? parseInt(width) : undefined;
};
