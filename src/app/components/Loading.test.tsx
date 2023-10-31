import { render } from "@testing-library/react";
import { it, expect } from "vitest";
import { Loading } from "./Loading.jsx";

it("renders", () => {
  expect(render(<Loading />).container.firstChild).toMatchSnapshot();
});
