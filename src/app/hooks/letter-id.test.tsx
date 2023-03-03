import { act, render } from "@testing-library/react";
import { it, expect } from "vitest";
import { useLetterId } from "./letter-id.js";

it("creates an ID", async () => {
  let id: string | undefined;

  const Test = () => {
    id = useLetterId();

    return null;
  };

  act(() => {
    render(<Test />);
  });

  expect(id).toMatch(/^[\w]+$/);
});
