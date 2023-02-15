import { Teko } from "@next/font/google";
import configuration from "@/configuration.json";

const titleFont = Teko({ subsets: ["latin"], weight: "300" });

export const ApplicationName = (): JSX.Element => (
  <span className={titleFont.className}>{configuration.name}</span>
);
