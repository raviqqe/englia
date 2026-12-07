import { describe, expect, it, vi } from "vitest";
import { generateSitemap } from "./sitemap.js";

const request = new Request("https://foo.com/sitemap.xml");
const page = { default: () => null };
const root = { id: "root", module: page, path: "" };

const generate = (
  routes: Parameters<typeof generateSitemap>[1],
  headers = new Headers(),
): Promise<Response> =>
  generateSitemap(request, routes, { baseUrl: "https://foo.com", headers });

const listLocations = async (
  routes: Parameters<typeof generateSitemap>[1],
): Promise<(string | null)[]> =>
  [
    ...new DOMParser()
      .parseFromString(await (await generate(routes)).text(), "application/xml")
      .getElementsByTagName("loc"),
  ].map(({ textContent }) => textContent);

describe(generateSitemap.name, () => {
  it("generates a sitemap", async () => {
    expect(
      await (
        await generate({
          root,
          "routes/foo": {
            id: "routes/foo",
            module: page,
            parentId: "root",
            path: "foo",
          },
        })
      ).text(),
    ).toBe(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        "<url><loc>https://foo.com/foo</loc></url>",
        "</urlset>",
      ].join("\n"),
    );
  });

  it("generates an empty sitemap", async () => {
    expect(await (await generate({})).text()).toBe(
      [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
        "</urlset>",
      ].join("\n"),
    );
  });

  it("sets a content type", async () => {
    expect((await generate({})).headers.get("content-type")).toBe(
      "application/xml",
    );
  });

  it("sets headers", async () => {
    const headers = (
      await generate(
        {},
        new Headers({ "cache-control": "public,max-age=42", foo: "bar" }),
      )
    ).headers;

    expect(headers.get("cache-control")).toBe("public,max-age=42");
    expect(headers.get("foo")).toBe("bar");
    expect(headers.get("content-type")).toBe("application/xml");
  });

  it("overrides a content type", async () => {
    expect(
      (
        await generate({}, new Headers({ "content-type": "text/html" }))
      ).headers.get("content-type"),
    ).toBe("application/xml");
  });

  it("lists static routes", async () => {
    expect(
      await listLocations({
        root,
        "routes/bar": {
          id: "routes/bar",
          module: page,
          parentId: "root",
          path: "bar",
        },
        "routes/foo": {
          id: "routes/foo",
          module: page,
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual(["https://foo.com/bar", "https://foo.com/foo"]);
  });

  it("lists an index route", async () => {
    expect(
      await listLocations({
        root,
        "routes/_index": {
          id: "routes/_index",
          index: true,
          module: page,
          parentId: "root",
        },
      }),
    ).toEqual(["https://foo.com"]);
  });

  it("lists a nested route", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: page,
          parentId: "root",
          path: "foo",
        },
        "routes/foo.bar": {
          id: "routes/foo.bar",
          module: page,
          parentId: "routes/foo",
          path: "bar",
        },
      }),
    ).toEqual(["https://foo.com/foo", "https://foo.com/foo/bar"]);
  });

  it("lists a nested index route", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: {},
          parentId: "root",
          path: "foo",
        },
        "routes/foo._index": {
          id: "routes/foo._index",
          index: true,
          module: page,
          parentId: "routes/foo",
        },
      }),
    ).toEqual(["https://foo.com/foo"]);
  });

  it("removes trailing slashes", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: {},
          parentId: "root",
          path: "foo/",
        },
        "routes/foo.bar": {
          id: "routes/foo.bar",
          module: page,
          parentId: "routes/foo",
          path: "bar/",
        },
      }),
    ).toEqual(["https://foo.com/foo/bar"]);
  });

  it("lists a route in a pathless layout", async () => {
    expect(
      await listLocations({
        root,
        "routes/_foo": {
          id: "routes/_foo",
          module: page,
          parentId: "root",
        },
        "routes/_foo.bar": {
          id: "routes/_foo.bar",
          module: page,
          parentId: "routes/_foo",
          path: "bar",
        },
      }),
    ).toEqual(["https://foo.com/bar"]);
  });

  it("lists an index route in nested pathless layouts", async () => {
    expect(
      await listLocations({
        root,
        "routes/_foo": {
          id: "routes/_foo",
          module: page,
          parentId: "root",
        },
        "routes/_foo._bar": {
          id: "routes/_foo._bar",
          module: page,
          parentId: "routes/_foo",
        },
        "routes/_foo._bar.baz._index": {
          id: "routes/_foo._bar.baz._index",
          index: true,
          module: page,
          parentId: "routes/_foo._bar",
          path: "baz",
        },
      }),
    ).toEqual(["https://foo.com/baz"]);
  });

  it("skips a root route", async () => {
    expect(
      await listLocations({
        root: {
          ...root,
          module: {
            ...page,
            handle: { getSitemapEntries: () => [{ route: "/foo" }] },
          },
        },
      }),
    ).toEqual([]);
  });

  it("skips a pathless layout route", async () => {
    expect(
      await listLocations({
        root,
        "routes/_foo": {
          id: "routes/_foo",
          module: page,
          parentId: "root",
        },
      }),
    ).toEqual([]);
  });

  it("skips a resource route", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: {},
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual([]);
  });

  it("skips dynamic routes", async () => {
    expect(
      await listLocations({
        root,
        "routes/$foo": {
          id: "routes/$foo",
          module: page,
          parentId: "root",
          path: ":foo",
        },
        "routes/$foo.bar": {
          id: "routes/$foo.bar",
          module: page,
          parentId: "routes/$foo",
          path: "bar",
        },
      }),
    ).toEqual([]);
  });

  it("skips a missing route", async () => {
    expect(await listLocations({ root, "routes/foo": undefined })).toEqual([]);
  });

  it("lists entries of a handle", async () => {
    expect(
      await listLocations({
        root,
        "routes/$foo": {
          id: "routes/$foo",
          module: {
            ...page,
            handle: {
              getSitemapEntries: () => [{ route: "/foo" }, { route: "/bar" }],
            },
          },
          parentId: "root",
          path: ":foo",
        },
      }),
    ).toEqual(["https://foo.com/foo", "https://foo.com/bar"]);
  });

  it("lists entries of an asynchronous handle", async () => {
    expect(
      await listLocations({
        root,
        "routes/$foo": {
          id: "routes/$foo",
          module: {
            ...page,
            handle: { getSitemapEntries: async () => [{ route: "/foo" }] },
          },
          parentId: "root",
          path: ":foo",
        },
      }),
    ).toEqual(["https://foo.com/foo"]);
  });

  it("lists entries of a handle in a resource route", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: {
            handle: { getSitemapEntries: () => [{ route: "/bar" }] },
          },
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual(["https://foo.com/bar"]);
  });

  it("passes a request to a handle", async () => {
    const getSitemapEntries = vi.fn(() => []);

    await generate({
      root,
      "routes/foo": {
        id: "routes/foo",
        module: { ...page, handle: { getSitemapEntries } },
        parentId: "root",
        path: "foo",
      },
    });

    expect(getSitemapEntries).toHaveBeenCalledWith(request);
  });

  it("lists no entries of a handle returning null", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: { ...page, handle: { getSitemapEntries: () => null } },
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual([]);
  });

  it("lists no entries of an asynchronous handle returning null", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: { ...page, handle: { getSitemapEntries: async () => null } },
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual([]);
  });

  it("skips null entries of a handle", async () => {
    expect(
      await listLocations({
        root,
        "routes/$foo": {
          id: "routes/$foo",
          module: {
            ...page,
            handle: {
              getSitemapEntries: () => [null, { route: "/foo" }, null],
            },
          },
          parentId: "root",
          path: ":foo",
        },
      }),
    ).toEqual(["https://foo.com/foo"]);
  });

  it("ignores a handle without sitemap entries", async () => {
    expect(
      await listLocations({
        root,
        "routes/foo": {
          id: "routes/foo",
          module: { ...page, handle: { foo: "bar" } },
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual(["https://foo.com/foo"]);
  });

  it("removes duplicate entries", async () => {
    expect(
      await listLocations({
        root,
        "routes/$foo": {
          id: "routes/$foo",
          module: {
            ...page,
            handle: {
              getSitemapEntries: () => [
                { route: "/foo" },
                { route: "/bar" },
                { route: "/foo" },
              ],
            },
          },
          parentId: "root",
          path: ":foo",
        },
        "routes/foo": {
          id: "routes/foo",
          module: page,
          parentId: "root",
          path: "foo",
        },
      }),
    ).toEqual(["https://foo.com/foo", "https://foo.com/bar"]);
  });

  it("escapes a URL", async () => {
    const routes = {
      root,
      "routes/$foo": {
        id: "routes/$foo",
        module: {
          ...page,
          handle: { getSitemapEntries: () => [{ route: "/<&>\"'" }] },
        },
        parentId: "root",
        path: ":foo",
      },
    };

    expect(await (await generate(routes)).text()).toContain(
      "<loc>https://foo.com/&lt;&amp;&gt;&quot;&#39;</loc>",
    );
    expect(await listLocations(routes)).toEqual(["https://foo.com/<&>\"'"]);
  });

  it("throws an error on an invalid entry", async () => {
    await expect(
      generate({
        root,
        "routes/$foo": {
          id: "routes/$foo",
          module: {
            ...page,
            handle: { getSitemapEntries: () => [{ path: "/foo" }] },
          },
          parentId: "root",
          path: ":foo",
        },
      }),
    ).rejects.toThrow();
  });
});
