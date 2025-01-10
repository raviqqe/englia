import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { LoadingText } from "./LoadingText.js";

it("renders", () => {
  expect(render(<LoadingText />).container.firstChild).toMatchSnapshot();
});
