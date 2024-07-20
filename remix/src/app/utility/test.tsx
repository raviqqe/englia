import { createRemixStub } from "@remix-run/testing";
import { render } from "@testing-library/react";

export const renderRemix = (element: JSX.Element) => {
  const Remix = createRemixStub([
    {
      Component: () => element,
      path: "/",
    },
  ]);

  return render(<Remix />);
};
