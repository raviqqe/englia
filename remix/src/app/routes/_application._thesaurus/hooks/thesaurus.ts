"use client";

import { type Path, useLocation } from "react-router";

export const useThesaurus = (): { antonyms: boolean } => {
  const location = useLocation();

  return { antonyms: isAntonymPage(location) };
};

export const isAntonymPage = ({ pathname }: Path): boolean =>
  pathname.includes("antonym");
