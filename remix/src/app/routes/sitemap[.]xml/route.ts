import configuration from "@dictionary/application/configuration";
import { generateSitemap } from "@nasa-gcn/remix-seo";
import {
  type LoaderFunctionArgs,
  type ServerBuild,
} from "@remix-run/server-runtime";
// @ts-expect-error Virtual modules not recognized by TypeScript
import { routes } from "virtual:remix/server-build";
import { buildQueryRouteHeaders } from "~/app/utility.js";
import { baseUrl } from "~/environment.js";

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  generateSitemap(request, routes as ServerBuild["routes"], {
    headers: buildQueryRouteHeaders(
      configuration.sitemap.age,
      configuration.sitemap.age,
      configuration.sitemap.age,
    ),
    siteUrl: baseUrl,
  });
