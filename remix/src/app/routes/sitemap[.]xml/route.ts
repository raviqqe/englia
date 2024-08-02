import configuration from "@dictionary/application/configuration";
import { generateSitemap } from "@nasa-gcn/remix-seo";
import { type LoaderFunctionArgs } from "@remix-run/server-runtime";
import { type ServerRouteManifest } from "@remix-run/server-runtime/dist/routes.js";
// @ts-expect-error Virtual modules not recognized by TypeScript
import { routes } from "virtual:remix/server-build";
import { buildQueryRouteHeaders } from "~/app/utility.js";
import { baseUrl } from "~/environment.js";

export async function loader({
  request,
}: LoaderFunctionArgs): Promise<Response> {
  return generateSitemap(request, routes as ServerRouteManifest, {
    headers: buildQueryRouteHeaders(
      configuration.sitemap.age,
      configuration.sitemap.age,
    ),
    siteUrl: baseUrl,
  });
}
