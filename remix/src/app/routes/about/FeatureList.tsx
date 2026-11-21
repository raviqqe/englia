import type { JSX, ReactNode } from "react";
import { featuresAnchor } from "./anchor.js";

interface Props {
  children: ReactNode;
}

export const FeatureList = ({ children }: Props): JSX.Element => (
  <div id={featuresAnchor}>{children}</div>
);
