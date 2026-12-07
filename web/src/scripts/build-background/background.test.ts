import { expect, it } from "vitest";
import { generateBackground } from "./background.js";

it("generates an SVG document", () => {
  const { documentElement } = new DOMParser().parseFromString(
    generateBackground(0),
    "image/svg+xml",
  );

  expect(documentElement.tagName).toBe("svg");
  expect(documentElement.getAttribute("viewBox")).toBe("0 0 1800 1200");
});

it("draws in grayscale", () => {
  expect(
    generateBackground(0)
      .match(/#[0-9a-f]+/g)
      ?.every((color) => /^#(.)\1\1$/.test(color)),
  ).toBe(true);
});

it("generates the same image for the same seed", () => {
  expect(generateBackground(42)).toBe(generateBackground(42));
});

it("generates different images for different seeds", () => {
  expect(generateBackground(1)).not.toBe(generateBackground(2));
});
