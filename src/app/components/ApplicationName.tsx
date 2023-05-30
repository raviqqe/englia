import classNames from "classnames";
import { Noto_Serif } from "next/font/google";
import configuration from "@/configuration.json";

const font = Noto_Serif({ subsets: ["latin"], weight: "400" });

interface Props {
  className?: string;
}

export const ApplicationName = ({ className }: Props): JSX.Element => (
  <span className={classNames(font.className, className)}>
    {configuration.name}
  </span>
);
