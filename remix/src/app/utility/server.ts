import configuration from "@dictionary/application/configuration";
import { type MetaDescriptor } from "@remix-run/react";
import { type TypedResponse } from "@remix-run/server-runtime";
import { canonicalFormFinder } from "~/main/edge/canonical-form-finder.js";
import { cachedRedirect } from "../utility.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
): Promise<TypedResponse<never> | null> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  return canonicalForm && word !== canonicalForm
    ? cachedRedirect(`${basePath}/${canonicalForm}`)
    : null;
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
    content: new URL(
      `/api/og/${encodeURIComponent(word)}`,
      `https://${configuration.domain.node}`,
    ),
    property: "og:image",
  },
  {
    content: configuration.title,
    property: "og:site_name",
  },
];
