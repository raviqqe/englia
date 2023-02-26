"use client";

import { useLinkClick, useSettings } from "@/app/hooks";
import { CircleButton } from "../CircleButton";
import { AddIcon } from "../icons";

interface IProps {
  word: string;
}

export const AddToListButton = ({ word }: IProps): JSX.Element | null => {
  const { signedIn } = useSettings();
  const onClick = useLinkClick(`/search/${word}/add`);

  return signedIn ? (
    <CircleButton onClick={onClick}>
      <AddIcon />
    </CircleButton>
  ) : null;
};
