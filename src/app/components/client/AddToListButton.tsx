"use client";

import { CircleButton } from "../CircleButton";
import { AddIcon } from "../icons/index";
import { useLinkClick, useSettings } from "@/app/hooks/index";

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
