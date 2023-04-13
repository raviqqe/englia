import Image from "next/image";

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
