"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { Button, IProps as IButtonProps } from "./Button";

interface IProps extends Omit<IButtonProps, "onClick"> {
  href: string;
}

// TODO Create rather a useLinkClick hook.
export const ButtonLink = ({ href, ...rest }: IProps): JSX.Element => {
  const router = useRouter();

  useEffect(() => {
    router.prefetch(href);
  }, [href]);

  return <Button {...rest} onClick={() => router.push(href)} />;
};
