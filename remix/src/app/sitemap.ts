import { map, uniqueBy } from "@raviqqe/loscore";
import { escape as escapeXml } from "es-toolkit";
import {
  array,
  function as function_,
  is,
  nullable,
  object,
  parse,
  string,
} from "valibot";

interface SitemapEntry {
  route: string;
}

type SitemapEntries = (SitemapEntry | null)[] | null;

export interface SitemapHandle {
  getSitemapEntries: (
    request: Request,
  ) => Promise<SitemapEntries> | SitemapEntries;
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

const sitemapEntriesType = nullable(
  array(nullable(object({ route: string() }))),
);

const removeTrailingSlash = (path: string): string => path.replace(/\/$/, "");

const listPathSegments = (
  routes: RouteManifest,
  id: string | undefined,
): string[] => {
  const route = id === undefined ? undefined : routes[id];

  return route
    ? [
        ...listPathSegments(routes, route.parentId),
        removeTrailingSlash(route.path ?? ""),
      ]
    : [];
};

const listEntries = async (
  request: Request,
  routes: RouteManifest,
  route: Route,
): Promise<SitemapEntry[]> => {
  if (route.id === "root") {
    return [];
  } else if (is(sitemapHandleType, route.module.handle)) {
    return (
      parse(
        sitemapEntriesType,
        await route.module.handle.getSitemapEntries(request),
      ) ?? []
    ).filter((entry) => entry !== null);
  } else if (!("default" in route.module) || !(route.path || route.index)) {
    return [];
  }

  const path = [
    "",
    ...listPathSegments(routes, route.id).filter((segment) => segment),
  ].join("/");

  return path.includes(":") ? [] : [{ route: path }];
};

export const generateSitemap = async (
  request: Request,
  routes: RouteManifest,
  { baseUrl, headers }: { baseUrl: string; headers: Headers },
): Promise<Response> =>
  new Response(
    [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
      ...map(
        uniqueBy(
          (
            await Promise.all(
              Object.values(routes)
                .filter((route) => route !== undefined)
                .map((route) => listEntries(request, routes, route)),
            )
          ).flat(),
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
