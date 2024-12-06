import { Fragment, type JSX, type ReactNode } from "react";

interface Props {
  children: ReactNode[];
}

export const BreadcrumbList = ({ children }: Props): JSX.Element => (
  <span>
    {children.map((child, index) => (
      <Fragment key={index}>
        {index !== 0 && " ▸ "}
        {child}
      </Fragment>
    ))}
  </span>
);
