"use client";

import { CircleButton } from "../CircleButton.js";
import { StarIcon } from "../icons/StarIcon.js";
import { useLinkClick } from "@/app/hooks/link-click.js";
import { useSettings } from "@/app/hooks/settings.js";
import { buildDefinitionUrl } from "@/app/utility.js";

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
