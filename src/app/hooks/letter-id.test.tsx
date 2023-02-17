import { it, expect } from "vitest";
import { act, render, screen } from "@testing-library/react";
import { useLetterId } from "./letter-id";

const Test = () => {
  const id = useLetterId();

  return <p data-testid="foo">{id}</p>;
};

it("creates an ID", async () => {
  act(() => {
    render(<Test />);
  });

  expect((await screen.findByTestId("foo")).textContent).toMatch(/^[\w]+$/);
});
