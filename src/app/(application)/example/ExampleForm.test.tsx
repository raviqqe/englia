import { render } from "@testing-library/react";
import { ExampleForm } from "./ExampleForm.jsx";
import { it } from "vitest";

it("renders without any error", () => {
  render(<ExampleForm />);
});
