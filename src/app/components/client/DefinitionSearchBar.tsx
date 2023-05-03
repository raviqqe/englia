"use client";

import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useDebounce } from "react-use";
import { useWordSuggestion } from "@/app/hooks";
import { sanitizeInput } from "@/app/utilities";
import { normalizeText } from "@/domain";
import { SearchBar } from "./SearchBar";

const prefetchDelay = 200;

interface Props {
  basePath: string;
  searchParameter?: boolean;
}

export const DefinitionSearchBar = ({
  basePath,
  searchParameter,
}: Props): JSX.Element => {
  const router = useRouter();
  const [word, setWord] = useState("");

  const createLink = useCallback(
    (word: string): string =>
      basePath +
      (searchParameter ? "?word=" : "/") +
      normalizeText(sanitizeInput(word)).toLowerCase(),
    [basePath, searchParameter]
  );

  useDebounce(
    () => {
      if (word) {
        router.prefetch(createLink(word));
      }
    },
    prefetchDelay,
    [word]
  );
  const words = useWordSuggestion(word);

  return (
    <SearchBar
      onSubmit={(word) => {
        const word = normalizeText(word);
      }}
    />
  );
};
