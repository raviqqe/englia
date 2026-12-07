import { routes } from "virtual:react-router/server-build";
import configuration from "@dictionary/application/configuration";
import type { LoaderFunctionArgs } from "react-router";
import { generateSitemap } from "~/app/sitemap.js";
import { buildQueryRouteHeaders } from "~/app/utility.js";
import { baseUrl } from "~/environment.js";

export const loader = ({ request }: LoaderFunctionArgs): Promise<Response> =>
  generateSitemap(request, routes, {
    baseUrl,
    headers: buildQueryRouteHeaders(
      configuration.sitemap.age,
      configuration.sitemap.age,
      configuration.sitemap.age,
    ),
  });
