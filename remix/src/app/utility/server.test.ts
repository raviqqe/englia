import configuration from "@dictionary/application/configuration";
import { describe, expect, it, vi } from "vitest";
import { generateOpenGraph } from "./server.js";

vi.mock("~/environment.js", () => ({
  apiAccessToken: "token",
  baseUrl: "https://foo.com",
}));

describe(generateOpenGraph.name, () => {
  it("generates meta", () => {
    expect(generateOpenGraph({ title: "foo", url: "/foo" })).toEqual([
      { content: "foo", property: "og:title" },
      { content: "/foo", property: "og:url" },
      {
        content: new URL(`https://${configuration.domain.main}/icon.png`),
        property: "og:image",
      },
      { content: configuration.title, property: "og:site_name" },
    ]);
  });

  it("generates meta for a word", () => {
    expect(
      generateOpenGraph({ title: "foo", url: "/foo", word: "bar" }),
    ).toEqual([
      { content: "foo", property: "og:title" },
      { content: "/foo", property: "og:url" },
      {
        content: new URL(`https://${configuration.domain.main}/api/og/bar`),
        property: "og:image",
      },
      { content: configuration.title, property: "og:site_name" },
    ]);
  });

  it("generates meta with a description", () => {
    expect(
      generateOpenGraph({
        description: "foo",
        title: "bar",
        url: "/bar",
        word: "baz",
      }),
    ).toEqual([
      { content: "bar", property: "og:title" },
      { content: "foo", property: "og:description" },
      { content: "/bar", property: "og:url" },
      {
        content: new URL(`https://${configuration.domain.main}/api/og/baz`),
        property: "og:image",
      },
      { content: configuration.title, property: "og:site_name" },
    ]);
  });

  it("generates an image URL for a word with a space", () => {
    expect(
      generateOpenGraph({ title: "foo", url: "/foo", word: "foo bar" }),
    ).toContainEqual({
      content: new URL(`https://${configuration.domain.main}/api/og/foo%20bar`),
      property: "og:image",
    });
  });
});
