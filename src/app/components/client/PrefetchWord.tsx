"use client";

import { clientApiClient } from "@/main/client/client-api-client.js";
import { useAsync } from "react-use";

interface Props {
  word: string;
}

export const PrefetchWord = ({ word }: Props): null => {
  useAsync(async () => {
    await clientApiClient.findSimpleWordDefinition(word);
  }, []);

  return null;
};
