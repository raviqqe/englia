import { map, uniqueBy } from "@raviqqe/loscore";
import { escape as escapeXml } from "es-toolkit";
import { array, function_, is, object, parse, string } from "valibot";

interface SitemapEntry {
  route: string;
}

export interface SitemapHandle {
  getSitemapEntries: (request: Request) => SitemapEntry[];
}

interface Route {
  id: string;
  index?: boolean;
  module: { default?: unknown; handle?: unknown };
  parentId?: string;
  path?: string;
}

type RouteManifest = Record<string, Route | undefined>;

const sitemapHandleType = object({ getSitemapEntries: function_() });

const sitemapEntriesType = array(object({ route: string() }));

const listPathSegments = (
  routes: RouteManifest,
  id: string | undefined,
): string[] => {
  const route = id === undefined ? undefined : routes[id];

  return route
    ? [
        ...listPathSegments(routes, route.parentId),
        ...(route.path?.split("/").filter((segment) => segment) ?? []),
      ]
    : [];
};

const listEntries = (
  request: Request,
  routes: RouteManifest,
  route: Route,
): SitemapEntry[] => {
  if (route.id === "root") {
    return [];
  } else if (is(sitemapHandleType, route.module.handle)) {
    return parse(
      sitemapEntriesType,
      route.module.handle.getSitemapEntries(request),
    );
  } else if (!("default" in route.module) || !(route.path || route.index)) {
    return [];
  }

  const path = ["", ...listPathSegments(routes, route.id)].join("/");

  return path.includes(":") ? [] : [{ route: path }];
};

export const generateSitemap = (
  request: Request,
  routes: RouteManifest,
  { baseUrl, headers }: { baseUrl: string; headers: Headers },
): Response =>
  new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...map(
        uniqueBy(
          Object.values(routes)
            .filter((route) => route !== undefined)
            .flatMap((route) => listEntries(request, routes, route)),
          ({ route }) => route,
        ),
        ({ route }) => `<url><loc>${escapeXml(baseUrl + route)}</loc></url>`,
      ),
      "</urlset>",
    ].join("\n"),
    {
      headers: {
        ...Object.fromEntries(headers),
        "content-type": "application/xml",
      },
    },
  );
