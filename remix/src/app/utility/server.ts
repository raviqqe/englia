import configuration from "@dictionary/application/configuration";
import { type MetaDescriptor } from "@remix-run/react";
import {
  type TypedDeferredData,
  type TypedResponse,
} from "@remix-run/server-runtime";
import { cachedDefer, cachedRedirect } from "../utility.js";
import { canonicalFormFinder } from "~/main/edge/canonical-form-finder.js";

export const redirectToCanonicalForm = async (
  basePath: string,
  word: string,
): Promise<
  TypedDeferredData<Record<string, unknown>> | TypedResponse<never>
> => {
  const canonicalForm = await canonicalFormFinder.find(word);

  return canonicalForm && word !== canonicalForm
    ? cachedRedirect(`${basePath}/${canonicalForm}`)
    : cachedDefer({});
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
