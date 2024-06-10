"use client";

import { useMedia } from "react-use";

interface Props {
  className?: string;
  children: React.ReactNode;
}

export const FoldedDetails = ({ className, children }: Props): JSX.Element => {
  const widthSmall = useMedia("(max-width: $laptop-width)");

  return (
    <details className={className} open={!widthSmall}>
      {children}
    </details>
  );
};
