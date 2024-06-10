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
  const narrow = useMedia(`(max-width: ${laptopWidth}px)`);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setOpen(!narrow);
  }, [narrow]);

  return (
    <details className={className} open={open}>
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
