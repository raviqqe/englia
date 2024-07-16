import { defaultImport } from "default-import";
import defaultImage from "next/image.js";

const Image = defaultImport(defaultImage);

interface Props {
  className?: string;
  size: number;
}

export const ApplicationLogo = ({ className, size }: Props): JSX.Element => (
  <Image
    alt="Logo"
    className={className}
    height={size}
    src="/icon.svg"
    width={size}
  />
);
