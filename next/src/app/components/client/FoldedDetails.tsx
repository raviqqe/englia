"use client";

import { useMedia } from "react-use";

const laptopWidth = 1366;

interface Props {
  className?: string;
  children: React.ReactNode;
}

export const FoldedDetails = ({ className, children }: Props): JSX.Element => {
  const widthSmall = useMedia(`(max-width: ${laptopWidth})`);

  console.log({ widthSmall });

  return (
    <details className={className} open={!widthSmall}>
      {children}
    </details>
  );
};
