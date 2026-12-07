import { Readable } from "node:stream";
import { map, uniqueBy } from "@raviqqe/loscore";
import { SitemapStream, streamToPromise } from "sitemap";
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

export const generateSitemap = async (
  request: Request,
  routes: RouteManifest,
  { baseUrl, headers }: { baseUrl: string; headers: Headers },
): Promise<Response> =>
  new Response(
    (
      await streamToPromise(
        Readable.from(
          map(
            uniqueBy(
              Object.values(routes)
                .filter((route) => route !== undefined)
                .flatMap((route) => listEntries(request, routes, route)),
              ({ route }) => route,
            ),
            ({ route }) => ({ url: route }),
          ),
        ).pipe(
          new SitemapStream({
            hostname: baseUrl,
            xmlns: { image: false, news: false, video: false, xhtml: false },
          }),
        ),
      )
    ).toString(),
    {
      headers: {
        ...Object.fromEntries(headers),
        "content-type": "application/xml",
      },
    },
  );
