import { useLocation } from "@remix-run/react";

export const useThesaurus = (): { antonyms: boolean } => {
  const { pathname } = useLocation();

  return { antonyms: pathname.includes("antonym") };
};
