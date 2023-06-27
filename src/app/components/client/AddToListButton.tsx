"use client";

import { CircleButton } from "../CircleButton.jsx";
import { StarIcon } from "../icons/StarIcon.jsx";
import { useLinkClick } from "@/app/hooks/link-click.js";
import { useSettings } from "@/app/hooks/settings.jsx";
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
