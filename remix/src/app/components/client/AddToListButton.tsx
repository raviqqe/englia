import type { JSX } from "react";
import { PrefetchPageLinks } from "react-router";
import { useLinkClick } from "~/app/hooks/link-click.js";
import { useSettings } from "~/app/hooks/settings.js";
import { buildDefinitionUrl } from "~/app/utility.js";
import { CircleButton } from "../CircleButton.js";
import { StarIcon } from "../icons/StarIcon.js";

interface Props {
  word: string;
}

export const AddToListButton = ({ word }: Props): JSX.Element | null => {
  const { signedIn } = useSettings();
  const path = `${buildDefinitionUrl(word)}/add-to-list`;
  const onClick = useLinkClick(path);

  return signedIn ? (
    <CircleButton label="Add to lists" onClick={onClick}>
      <StarIcon />
      <PrefetchPageLinks page={path} />
    </CircleButton>
  ) : null;
};
