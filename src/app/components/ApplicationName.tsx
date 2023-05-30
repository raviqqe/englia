import classNames from "classnames";
import { Dancing_Script } from "next/font/google";
import configuration from "@/configuration.json";

const font = Dancing_Script({ subsets: ["latin"] });

interface Props {
  className?: string;
}

export const ApplicationName = ({ className }: Props): JSX.Element => (
  <span className={classNames(font.className, className)}>
    {configuration.name}
  </span>
);
