import { Image as Component, type Props } from "@/app/components";

export const Image = (props: Omit<Props, "loading">): JSX.Element => (
  <Component loading="eager" {...props} />
);
