import { size } from "lodash-unified";
import { canonicalFormFinder } from "@/main/edge.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
  searchParameters: Record<string, string> = {}
): Promise<void> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    const searchString = size(searchParameters)
      ? "?" + new URLSearchParams(searchParameters).toString()
      : "";

    // TODO Enable redirects.
    // eslint-disable-next-line no-console
    console.log("REDIRECT:", `${basePath}/${canonicalForm}${searchString}`);
    // redirect(`${basePath}/${canonicalForm}${searchString}`);
  }
};
