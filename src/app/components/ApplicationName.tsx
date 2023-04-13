import { Teko } from "next/font/google";
import configuration from "@/configuration.json";
import classNames from "classnames";

const font = Teko({ subsets: ["latin"], weight: "300" });

interface Props {
  className?: string;
}

export const ApplicationName = ({ className }: Props): JSX.Element => (
  <span className={classNames(font.className, className)}>
    {configuration.name}
  </span>
);
