import { Teko } from "next/font/google";
import configuration from "@/configuration.json.js";

const font = Teko({ subsets: ["latin"], weight: "300" });

export const ApplicationName = (): JSX.Element => (
  <span className={font.className}>{configuration.name}</span>
);
