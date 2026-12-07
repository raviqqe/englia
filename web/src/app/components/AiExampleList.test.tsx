import { screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { renderRouter } from "../utility/test.js";
import { AiExampleList } from "./AiExampleList.js";

it("renders examples", () => {
  renderRouter(<AiExampleList list={"- foo bar\n- baz"} />);

  expect(
    screen.getAllByRole("listitem").map(({ textContent }) => textContent),
  ).toEqual(["foo bar", "baz"]);
});

it("links words", () => {
  renderRouter(<AiExampleList list="- foo bar" />);

  expect(
    screen.getAllByRole("link").map((link) => link.getAttribute("href")),
  ).toEqual(["/definition/foo", "/definition/bar"]);
});

it("links no highlighted word", () => {
  renderRouter(<AiExampleList list="- foo bar" words={["foo"]} />);

  expect(
    screen.getAllByRole("link").map((link) => link.getAttribute("href")),
  ).toEqual(["/definition/bar"]);
});

it("links no word with links disabled", () => {
  renderRouter(<AiExampleList linkDisabled list="- foo bar" words={["foo"]} />);

  expect(screen.queryAllByRole("link")).toEqual([]);
});
