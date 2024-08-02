import { generateSitemap } from "@nasa-gcn/remix-seo";
import {
  ServerBuild,
  type LoaderFunctionArgs,
} from "@remix-run/server-runtime";
import configuration from "@dictionary/application/configuration";
import { baseUrl } from "~/environment.js";
import { buildQueryRouteHeaders } from "~/app/utility.js";

export async function loader({ request, context }: LoaderFunctionArgs) {
  const serverBuild = await context.serverBuild;

  return generateSitemap(request, (serverBuild as ServerBuild).routes, {
    siteUrl: baseUrl,
    headers: buildQueryRouteHeaders(
      configuration.sitemap.age,
      configuration.sitemap.age,
    ),
  });
}
