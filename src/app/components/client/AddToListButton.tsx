"use client";

import { CircleButton } from "../CircleButton.js";
import { AddIcon } from "../icons/index.js";
import { useLinkClick, useSettings } from "@/app/hooks/index.js";

interface IProps {
  word: string;
}

export const AddToListButton = ({ word }: IProps): JSX.Element | null => {
  const { signedIn } = useSettings();
  const onClick = useLinkClick(`/search/${word}/add`);

  return signedIn ? (
    <CircleButton label="Add to lists" onClick={onClick}>
      <AddIcon />
    </CircleButton>
  ) : null;
};
