import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { Loading } from "./Loading.js";

it("renders", () => {
  expect(render(<Loading />).container.firstChild).toMatchSnapshot();
});
