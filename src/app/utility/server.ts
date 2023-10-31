import { size } from "lodash-es";
import { notFound, redirect } from "next/navigation.js";
import { canonicalFormFinder } from "@/main/edge/canonical-form-finder.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
  searchParameters: Record<string, string> = {},
): Promise<void> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  if (!canonicalForm) {
    notFound();
  } else if (canonicalForm && word !== canonicalForm) {
    const searchString = size(searchParameters)
      ? "?" + new URLSearchParams(searchParameters).toString()
      : "";

    redirect(`${basePath}/${canonicalForm}${searchString}`);
  }
};
