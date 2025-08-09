import { type RenderResult, render } from "@testing-library/react";
import type { JSX } from "react";
import { createRoutesStub } from "react-router";

export const renderRemix = (element: JSX.Element): RenderResult => {
  const Remix = createRoutesStub([
    {
      
      Component: () => element,
      path: "/",
    },
  ]);

  return render(<Remix />);
};
