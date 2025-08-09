import { render, type RenderResult } from "@testing-library/react";
import type { JSX } from "react";
import { createRoutesStub } from "react-router";

export const renderRemix = (element: JSX.Element): RenderResult => {
  const Remix = createRoutesStub([
    {
      // eslint-disable-next-line @typescript-eslint/naming-convention
      Component: () => element,
      path: "/",
    },
  ]);

  return render(<Remix />);
};
