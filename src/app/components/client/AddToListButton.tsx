"use client";

import { CircleButton } from "../CircleButton.jsx";
import { StarIcon } from "../icons.js";
import { useLinkClick, useSettings } from "@/app/hooks.js";
import { buildDefinitionUrl } from "@/app/utilities.js";

interface Props {
  word: string;
}

export const AddToListButton = ({ word }: Props): JSX.Element | null => {
  const { signedIn } = useSettings();
  const onClick = useLinkClick(buildDefinitionUrl(word) + "/add");

  return signedIn ? (
    <CircleButton label="Add to lists" onClick={onClick}>
      <StarIcon />
    </CircleButton>
  ) : null;
};
