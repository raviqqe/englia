import { join } from "node:path";
import { size } from "lodash-unified";
import { redirect } from "next/navigation.js";
import { canonicalFormFinder } from "@/main/edge.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
  searchParameters: Record<string, string> = {}
): Promise<void> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    redirect(
      join(basePath, canonicalForm) +
        (size(searchParameters)
          ? new URLSearchParams(searchParameters).toString()
          : "")
    );
  }
};
