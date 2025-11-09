import configuration from "@dictionary/application/configuration";
import { generateSitemap } from "@nasa-gcn/remix-seo";
import type { LoaderFunctionArgs } from "react-router";
import { buildQueryRouteHeaders } from "~/app/utility.js";
import { baseUrl } from "~/environment.js";

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  generateSitemap(
    request,
    // TODO Generate sitemaps.
    {},
    {
      headers: buildQueryRouteHeaders(
        configuration.sitemap.age,
        configuration.sitemap.age,
        configuration.sitemap.age,
      ),
      siteUrl: baseUrl,
    },
  );
