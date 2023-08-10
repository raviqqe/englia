"use client";

import { useAsync } from "react-use";
import { clientApiClient } from "@/main/client/client-api-client.js";

interface Props {
  word: string;
}

export const PrefetchWord = ({ word }: Props): null => {
  useAsync(async () => {
    await clientApiClient.findSimpleWordDefinition(word);
  }, []);

  return null;
};
