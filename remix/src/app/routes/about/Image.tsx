import { type JSX } from "react";
import { Image as Component, type Props } from "~/app/components/Image.js";

export const Image = (props: Omit<Props, "loading">): JSX.Element => (
  <Component loading="eager" {...props} />
);
