import configuration from "@dictionary/application/configuration";
import type { MetaDescriptor } from "react-router";
import { canonicalFormFinder } from "~/main/edge/canonical-form-finder.js";
import { cachedRedirect } from "../utility.js";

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
      `https://${configuration.domain.main}`,
    ),
    property: "og:image",
  },
  {
    content: configuration.title,
    property: "og:site_name",
  },
];

export const limitRate = async (
  limiter: RateLimit,
  request: Request,
  handle: (request: Request) => Promise<Response>,
): Promise<Response> =>
  (
    await limiter.limit({
      key: request.headers.get("cf-connecting-ip") ?? "",
    })
  ).success
    ? handle(request)
    : new Response(null, { status: 429 });
