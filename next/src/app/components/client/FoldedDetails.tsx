"use client";

export interface Props {
  className?: string;
  children: React.ReactNode;
}

export const FoldedDetails = ({ className, children }: Props): JSX.Element => {
  return (
    <details className={className} open>
      {children}
    </details>
  );
};
