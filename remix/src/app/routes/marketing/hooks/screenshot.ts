import { useSearchParams } from "react-router";

export const useScreenshotWidth = (): number | undefined => {
  const [parameters] = useSearchParams();
  const width = parameters.get("width");

  return width ? Number.parseInt(width, 10) : undefined;
};
