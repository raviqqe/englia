import { useIntersection } from "@raviqqe/react-hooks";
import { render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { Reveal } from "./Reveal.js";

vi.mock("@raviqqe/react-hooks", () => ({ useIntersection: vi.fn() }));

const createIntersection = (
  isIntersecting: boolean,
): IntersectionObserverEntry => ({
  boundingClientRect: new DOMRect(),
  intersectionRatio: Number(isIntersecting),
  intersectionRect: new DOMRect(),
  isIntersecting,
  rootBounds: null,
  target: document.body,
  time: 0,
});

const isHidden = (): boolean =>
  screen.getByText("foo").className.includes("hidden");

it("shows content before observing it", () => {
  vi.mocked(useIntersection).mockReturnValue(null);

  render(<Reveal>foo</Reveal>);

  expect(isHidden()).toBe(false);
});

it("hides content out of a viewport", () => {
  vi.mocked(useIntersection).mockReturnValue(createIntersection(false));

  render(<Reveal>foo</Reveal>);

  expect(isHidden()).toBe(true);
});

it("shows content in a viewport", () => {
  vi.mocked(useIntersection).mockReturnValue(createIntersection(true));

  render(<Reveal>foo</Reveal>);

  expect(isHidden()).toBe(false);
});

it("keeps content shown after it leaves a viewport", () => {
  vi.mocked(useIntersection).mockReturnValue(createIntersection(true));

  const { rerender } = render(<Reveal>foo</Reveal>);

  vi.mocked(useIntersection).mockReturnValue(createIntersection(false));
  rerender(<Reveal>foo</Reveal>);

  expect(isHidden()).toBe(false);
});
