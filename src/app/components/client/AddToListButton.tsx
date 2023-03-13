"use client";

import { CircleButton } from "../CircleButton";
import { StarIcon } from "../icons";
import { useLinkClick, useSettings } from "@/app/hooks";
import { buildDefinitionUrl } from "@/app/utilities";

interface IProps {
  word: string;
}

export const AddToListButton = ({ word }: IProps): JSX.Element | null => {
  const { signedIn } = useSettings();
  const onClick = useLinkClick(buildDefinitionUrl(word) + "/add");

  return signedIn ? (
    <CircleButton label="Add to lists" onClick={onClick}>
      <StarIcon />
    </CircleButton>
  ) : null;
};
