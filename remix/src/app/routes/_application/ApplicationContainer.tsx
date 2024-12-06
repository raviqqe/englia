import classNames from "classnames/bind.js";
import { type JSX, type ReactNode } from "react";
import styles from "./ApplicationContainer.module.scss";
import { Toaster } from "~/app/components/client/Toaster.js";
import { useFake } from "~/app/hooks/fake.js";
import { useSettings } from "~/app/hooks/settings.js";

const classes = classNames.bind(styles);

interface Props {
  children: ReactNode;
  className?: string;
}

export const ApplicationContainer = ({
  children,
  className,
}: Props): JSX.Element => {
  const { theme } = useSettings();
  const fake = useFake();

  return (
    <div className={classes("container", className, theme)}>
      <div className={classes("content", { fake })}>{children}</div>
      <Toaster />
    </div>
  );
};
