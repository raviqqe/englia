import { type Location, useLocation } from "@remix-run/react";

export const useThesaurus = (): { antonyms: boolean } => {
  const location = useLocation();

  return { antonyms: isAntonymPage(location) };
};

export const isAntonymPage = ({ pathname }: Location): boolean =>
  pathname.includes("antonym");
