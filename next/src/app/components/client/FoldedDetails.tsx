"use client";

import { useEffect, useState } from "react";
import { useMedia } from "react-use";

const laptopWidth = 1366;

interface Props {
  className?: string;
  summary: React.ReactNode;
  children: React.ReactNode;
}

export const FoldedDetails = ({
  className,
  summary,
  children,
}: Props): JSX.Element => {
  const narrow = useMedia(`(max-width: ${laptopWidth}px)`, false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!narrow);
  }, [narrow]);

  // https://github.com/facebook/react/issues/15486
  return (
    <details className={className} open={open}>
      {/* eslint-disable-next-line jsx-a11y/click-events-have-key-events, jsx-a11y/no-static-element-interactions */}
      <summary
        onClick={(event) => {
          event.preventDefault();
          setOpen(!open);
        }}
      >
        {summary}
      </summary>
      {children}
    </details>
  );
};
