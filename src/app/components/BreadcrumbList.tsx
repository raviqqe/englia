const separator = " ▸ ";

interface IProps {
  segments: string[];
}

export const BreadcrumbList = ({ segments }: IProps): JSX.Element => (
  <span>{segments.join(separator)}</span>
);
