import configuration from "@dictionary/application/configuration";
import { type MetaDescriptor } from "@remix-run/react";
import { cachedRedirect } from "../utility.js";
import { canonicalFormFinder } from "~/main/edge/canonical-form-finder.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
): Promise<void> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  if (canonicalForm && word !== canonicalForm) {
    cachedRedirect(`${basePath}/${canonicalForm}`);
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
