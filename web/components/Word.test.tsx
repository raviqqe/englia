import { render } from "@testing-library/react";
import { Word } from "./Word";
import { it } from "vitest";

it("renders", () => {
  render(<Word>foo</Word>);
});
