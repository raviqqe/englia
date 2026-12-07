import type { JSX, ReactNode } from "react";
import { featureListAnchor } from "./anchor.js";

interface Props {
  children: ReactNode;
}

export const FeatureList = ({ children }: Props): JSX.Element => (
  <div id={featureListAnchor}>{children}</div>
);
