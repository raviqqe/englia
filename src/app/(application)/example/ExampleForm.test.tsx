import { render } from "@testing-library/react";
import { it } from "vitest";
import { ExampleForm } from "./ExampleForm.jsx";

it("renders without any error", () => {
  render(<ExampleForm />);
});
