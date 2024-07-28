import * as configuration from "@dictionary/application/configuration";
import classNames from "classnames";
import { Teko } from "next/font/google";

const font = Teko({ subsets: ["latin"], weight: "300" });

interface Props {
  className?: string;
}

export const ApplicationName = ({ className }: Props): JSX.Element => (
  <span className={classNames(font.className, className)}>
    {configuration.name}
  </span>
);
