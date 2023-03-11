import { Fragment, ReactNode } from "react";

interface IProps {
  children: ReactNode[];
}

export const BreadcrumbList = ({ children }: IProps): JSX.Element => {
  return (
    <span>
      {children.map((child, index) => (
        <Fragment key={index}>
          {index !== 0 && " ▸ "}
          {child}
        </Fragment>
      ))}
    </span>
  );
};
