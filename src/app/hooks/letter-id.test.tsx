import { it, expect } from "vitest";
import { act, render } from "@testing-library/react";
import { useLetterId } from "./letter-id";

it("creates an ID", async () => {
  let id: string | undefined;

  const Test = () => {
    id = useLetterId();

    return <p data-testid="foo">{id}</p>;
  };

  act(() => {
    render(<Test />);
  });

  expect(id).toMatch(/^[\w]+$/);
});
