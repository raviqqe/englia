import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";
import { ErrorMessage } from "./ErrorMessage.jsx";

it("renders an error", () => {
  render(<ErrorMessage error={new Error("foo")} />);

  expect(screen.getByText(/foo/).textContent).toBe("foo");
});

it("renders a non-error error", () => {
  render(<ErrorMessage error={{}} />);

  expect(screen.getByText(/Please retry later./)).toBeTruthy();
});
