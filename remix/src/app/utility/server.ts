import * as configuration from "@dictionary/application/configuration";
import { size } from "@raviqqe/loscore";
import { type MetaDescriptor } from "@remix-run/react";
import { redirect } from "next/navigation.js";
import { baseUrl } from "~/environment.js";
import { canonicalFormFinder } from "~/main/edge/canonical-form-finder.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
  searchParameters: Record<string, string> = {},
): Promise<void> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    const searchString = size(searchParameters)
      ? "?" + new URLSearchParams(searchParameters).toString()
      : "";

    redirect(`${basePath}/${canonicalForm}${searchString}`);
  }
};

export const generateOpenGraph = ({
  description,
  title,
  url,
  word,
}: {
  description?: string;
  title: string;
  url: string;
  word: string;
}): MetaDescriptor[] => [
  {
    content: title,
    property: "og:title",
  },
  ...(description
    ? [
        {
          content: description,
          property: "og:description",
        },
      ]
    : []),
  {
    content: url,
    property: "og:url",
  },
  {
    content: new URL(`/api/og/${encodeURIComponent(word)}`, baseUrl),
    property: "og:image",
  },
  {
    content: configuration.title,
    property: "og:site_name",
  },
];
