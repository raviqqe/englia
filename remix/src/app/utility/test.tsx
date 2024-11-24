import { createRoutesStub } from "react-router";
import { render, type RenderResult } from "@testing-library/react";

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
